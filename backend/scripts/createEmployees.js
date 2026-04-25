// backend/scripts/createEmployees.js

import Employee from "../models/employee.model.js";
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

// Number words for names
const numberToWord = [
	"One",
	"Two",
	"Three",
	"Four",
	"Five",
	"Six",
	"Seven",
	"Eight",
	"Nine",
	"Ten",
];

// Branches for cycling
const branches = ["Main Branch", "Branch 1", "Branch 2"];

// Departments for variety
const departments = ["HR", "Finance", "IT", "Marketing", "Operations"];

// Positions for variety
const positions = ["Staff", "Assistant", "Officer", "Specialist", "Manager"];

// Generate employees data
const employeesData = Array.from({ length: 10 }, (_, i) => {
	const word = numberToWord[i];
	const number = i + 1;
	const branch = branches[i % branches.length];
	const department = departments[i % departments.length];
	const position = positions[i % positions.length];

	return {
		name: `Employee ${word}`,
		email: `employee${number}@example.com`,
		branch,
		department,
		position,
		hireDate: new Date(2020, i % 12, (i + 1) * 2), // staggered dates
	};
});

// Function to create employees
const createEmployees = async () => {
	try {
		await connectDB();

		for (const emp of employeesData) {
			const { name, email, branch, department, position, hireDate } = emp;

			// Create Firebase Auth account
			const userRecord = await auth.createUser({
				email,
				password: "123123123", // default password
				displayName: name,
			});

			console.log(`✅ Firebase user created: ${userRecord.uid} for ${email}`);

			// Create User document
			const newUser = await User.create({
				firebaseUID: userRecord.uid,
				name,
				email,
				role: "employee",
			});

			// Create Employee document linked to User
			await Employee.create({
				userId: newUser._id,
				name,
				email,
				branch,
				department,
				position,
				hireDate,
			});

			console.log(`👤 Employee record created: ${name}`);
		}

		console.log("🎉 All employees created successfully!");
		process.exit(0);
	} catch (error) {
		console.error("❌ Error creating employees:", error);
		process.exit(1);
	}
};

createEmployees();
