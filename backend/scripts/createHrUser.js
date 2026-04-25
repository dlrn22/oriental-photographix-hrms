// backend/scripts/createHR.js

import Hr from "../models/hr.model.js";
import User from "../models/user.model.js";
import admin from "firebase-admin";
import { createRequire } from "node:module";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const require = createRequire(import.meta.url);
const serviceAccount = require("../config/serviceAccountKey.json");

// Initialize Firebase Admin SDK
admin.initializeApp({
	credential: admin.credential.cert(serviceAccount),
	emulatorAuthHost: "localhost:9099", // connect to Auth Emulator
});

const auth = admin.auth();

// MongoDB connection
const connectDB = async () => {
	try {
		await mongoose.connect(process.env.MONGO_URI);
		console.log("✅ MongoDB connected");
	} catch (error) {
		console.error("❌ MongoDB connection error:", error);
		process.exit(1);
	}
};

// HR accounts to seed
const hrAccounts = [
	{
		email: "hr1@example.com",
		password: "123123123",
		displayName: "HR Member 1",
		branch: "Branch 1",
		position: "HR Employee",
		contactNumber: "09171234561",
	},
	{
		email: "hr2@example.com",
		password: "123123123",
		displayName: "HR Member 2",
		branch: "Branch 2",
		position: "HR Employee",
		contactNumber: "09171234562",
	},
	{
		email: "hr3@example.com",
		password: "123123123",
		displayName: "HR Member 3",
		branch: "Branch 3",
		position: "HR Employee",
		contactNumber: "09171234563",
	},
	{
		email: "hr4@example.com",
		password: "123123123",
		displayName: "HR Member 4",
		branch: "Branch 4",
		position: "HR Employee",
		contactNumber: "09171234564",
	},
	{
		email: "hr5@example.com",
		password: "123123123",
		displayName: "HR Member 5",
		branch: "Branch 5",
		position: "HR Employee",
		contactNumber: "09171234565",
	},
];

// Seeder function
const createHRs = async () => {
	try {
		await connectDB();

		for (const acc of hrAccounts) {
			// 1. Create Firebase Auth user
			const userRecord = await auth.createUser({
				email: acc.email,
				password: acc.password,
				displayName: acc.displayName,
				disabled: false,
			});

			// 2. Assign HR custom claim
			await auth.setCustomUserClaims(userRecord.uid, { role: "hr" });

			// 3. Create User document in MongoDB
			const userDoc = await User.create({
				firebaseUID: userRecord.uid,
				name: acc.displayName, // ✅ required by User schema
				email: acc.email,
				role: "hr",
			});

			// 4. Create HR profile in MongoDB
			await Hr.create({
				userID: userDoc._id,
				branch: acc.branch,
				position: acc.position,
				contactNumber: acc.contactNumber,
				// permissions field will use default from schema
			});

			console.log(`✅ HR account created: ${acc.displayName} (${acc.email})`);
		}
	} catch (error) {
		console.error("❌ Error creating HR accounts:", error);
	} finally {
		mongoose.disconnect();
		process.exit(0);
	}
};

createHRs();
