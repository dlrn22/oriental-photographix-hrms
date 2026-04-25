// backend/middleware/authMiddleware.js

import admin from "firebase-admin"; // Firebase Admin SDK
import { admin as initializedAdminApp } from "../config/firebaseAdmin.js";

// Corrected import: 'admin' is the named export you need

export const requireAuth = async (req, res, next) => {
	console.log(
		`(${new Date().toLocaleTimeString("en-US", {
			hour12: false,
		})}) Backend Auth Middleware: Entered requireAuth.`
	);

	const authHeader = req.headers.authorization;

	if (!authHeader || !authHeader.startsWith("Bearer ")) {
		console.warn(
			`(${new Date().toLocaleTimeString("en-US", {
				hour12: false,
			})}) Backend Auth Middleware: No Authorization header or invalid format.`
		);
		return res.status(401).json({
			mesage: `((${new Date().toLocaleTimeString("en-US", {
				hour12: false,
			})}) No token provided or invalid format.`,
		});
	}

	const idToken = authHeader.split(" ")[1];
	console.log(
		`(${new Date().toLocaleTimeString("en-US", {
			hour12: false,
		})}) Backend Auth Middleware: Extracted ID Token. Length:`,
		idToken.length
	);

	try {
		// Use the correctly imported 'admin' instance
		console.log(
			`(${new Date().toLocaleTimeString("en-US", {
				hour12: false,
			})}) Backend Auth Middleware: Attempting to verify ID Token...`
		);
		const decodedToken = await initializedAdminApp
			.auth()
			.verifyIdToken(idToken);
		console.log(
			`(${new Date().toLocaleTimeString("en-US", {
				hour12: false,
			})}) Backend Auth Middleware: Token successfully decoded for UID:`,
			decodedToken.uid
		);

		req.user = decodedToken;
		next();
	} catch (error) {
		console.error(
			`(${new Date().toLocaleTimeString("en-US", {
				hour12: false,
			})}) Backend Auth Middleware: Token verification failed.`,
			error.code,
			error.message
		);

		if (error.code === "auth/id-token-expired") {
			return res.status(401).json({
				mesage: `((${new Date().toLocaleTimeString("en-US", {
					hour12: false,
				})}) Unauthorized: Token expired. Please log in again.`,
			});
		}
		if (error.code === "auth/argument-error") {
			return res.status(401).json({
				mesage: `((${new Date().toLocaleTimeString("en-US", {
					hour12: false,
				})}) Unauthorized: Invalid token format or value.`,
			});
		}
		if (error.code === "auth/invalid-credential") {
			return res.status(401).json({
				mesage: `((${new Date().toLocaleTimeString("en-US", {
					hour12: false,
				})}) Unauthorized: Invalid credential. Token might be malformed or revoked.`,
			});
		}

		return res.status(401).json({
			mesage: `((${new Date().toLocaleTimeString("en-US", {
				hour12: false,
			})}) Unauthorized: Token verification failed.`,
		});
	}
};
