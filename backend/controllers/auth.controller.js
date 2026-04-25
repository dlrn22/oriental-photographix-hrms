// backend/controllers/auth.controller.js

import User from "../models/user.model.js";
import admin from "firebase-admin";

export const firebaseSignup = async (req, res) => {
	const { name, email } = req.body;
	const idToken = req.headers.authorization?.split(" ")[1];

	if (!idToken) {
		return res.status(400).json({ message: "Firebase ID token is missing." });
	}

	try {
		const decodedToken = await admin.auth().verifyIdToken(idToken);
		const firebaseUID = decodedToken.uid;

		let user = await User.findOne({ firebaseUID: firebaseUID });

		if (user) {
			console.log("Backend: User already exists in MongoDB:", user.email);
			return res
				.status(200)
				.json({ message: "User already registered.", user });
		}

		const newUser = new User({
			firebaseUID: firebaseUID,
			name: name,
			email: email,
			role: "applicant",
		});
		await newUser.save();

		res.status(201).json({
			message: "User registered successfully in MongoDB",
			user: newUser,
		});
	} catch (error) {
		console.error(
			"Backend Auth Controller: Error during Firebase token verification or MongoDB signup:",
			error
		);

		if (error.code === "auth/id-token-expired") {
			return res
				.status(401)
				.json({ message: "Unauthorized: Token expired. Please log in again." });
		}
		if (error.code === "auth/argument-error") {
			return res
				.status(401)
				.json({ message: "Unauthorized: Invalid token format or value." });
		}
		res.status(500).json({ message: "Failed to register user in backend." });
	}
};

// This is the endpoint called on refresh, protected by requireAuth
export const getUserProfile = async (req, res) => {
	try {
		// req.user is populated by the requireAuth middleware after token verification
		const firebaseUid = req.user.uid;

		const user = await User.findOne({ firebaseUID: firebaseUid });

		if (!user) {
			console.warn(
				`Backend Auth Controller: User with Firebase UID ${firebaseUid} not found in MongoDB.`
			);
			return res
				.status(404)
				.json({ message: "User profile not found in database." });
		}

		res.status(200).json({ user: user });
	} catch (error) {
		console.error(
			"Backend Auth Controller: Error fetching user profile from DB:",
			error
		);
		res.status(500).json({ message: "Server error fetching profile." });
	}
};

export const firebaseLogin = async (req, res) => {
	const { idToken } = req.body;

	try {
		const decodedToken = await admin.auth().verifyIdToken(idToken);
		const firebaseUid = decodedToken.uid;

		let user = await User.findOne({ firebaseUID: firebaseUid });

		if (!user) {
			console.warn(
				`Backend Auth Controller: User with Firebase UID ${firebaseUid} not found in DB during firebaseLogin. Creating basic record.`
			);
			user = new User({
				firebaseUID: firebaseUid,
				email: decodedToken.email,
				name: decodedToken.name || "Unnamed User",
				role: "applicant",
			});
			await user.save();
		}

		res.status(200).json({ message: "Login successful", user: user });
	} catch (error) {
		console.error(
			"Backend Auth Controller: Error during backend Firebase login:",
			error
		);
		res
			.status(401)
			.json({ message: "Unauthorized: Invalid token or backend error." });
	}
};
