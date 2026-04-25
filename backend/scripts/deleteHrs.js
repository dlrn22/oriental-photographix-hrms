// backend/scripts/deleteHRs.js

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

const deleteHRs = async () => {
	try {
		await connectDB();

		// Find all HR users
		const hrUsers = await User.find({ role: "hr" });

		if (hrUsers.length === 0) {
			console.log("ℹ️ No HR users found.");
			process.exit(0);
		}

		for (const user of hrUsers) {
			try {
				// Delete from Firebase Auth
				await auth.deleteUser(user.firebaseUID);
				console.log(`🗑️ Deleted Firebase user: ${user.email}`);

				// Delete HR record
				await Hr.deleteOne({ userID: user._id });
				console.log(`🗑️ Deleted HR record for: ${user.email}`);

				// Delete User record
				await User.deleteOne({ _id: user._id });
				console.log(`🗑️ Deleted User record for: ${user.email}`);
			} catch (err) {
				console.error(`❌ Error deleting HR ${user.email}:`, err.message);
			}
		}

		console.log("🎉 All HRs deleted successfully!");
		process.exit(0);
	} catch (error) {
		console.error("❌ Error in deleteHRs script:", error);
		process.exit(1);
	}
};

deleteHRs();
