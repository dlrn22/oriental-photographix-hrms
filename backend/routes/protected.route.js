import User from "../models/user.model.js";
import { admin } from "../config/firebaseAdmin.js";

export const requireAuth = async (req, res, next) => {
	console.log("--- requireAuth middleware entered ---");

	const authHeader = req.headers.authorization;
	console.log("Authorization Header:", authHeader); // Log the full header

	if (!authHeader || !authHeader.startsWith("Bearer ")) {
		console.log("No token provided or invalid format.");
		return res.status(401).json({ message: "No token provided" });
	}

	const idToken = authHeader.split(" ")[1];
	console.log(
		"Extracted ID Token (first 50 chars):",
		idToken.substring(0, 50) + "..."
	); // Log part of the token

	try {
		const decodedToken = await admin.auth().verifyIdToken(idToken);
		console.log("Token successfully decoded for UID:", decodedToken.uid);
		console.log("Decoded Token Claims:", decodedToken.role); // Log a specific claim, e.g., role

		// Attach user info to the request for downstream middleware/routes
		req.user = decodedToken;

		// Optional: Check custom claim if your route specifically requires it
		if (decodedToken.role !== "hr") {
			console.log("User is not HR. Role:", decodedToken.role);
			return res.status(403).json({ message: "Forbidden: Insufficient role" });
		}

		next(); // Proceed to the next middleware/route handler
	} catch (error) {
		console.error("Error during token verification:", error.message); // Log the specific error message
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
		// This is the common error when Admin SDK tries to verify emulator token against cloud
		if (error.message.includes("FIREBASE_AUTH_EMULATOR_HOST")) {
			return res.status(401).json({
				message:
					"Unauthorized: Emulator config issue. Token likely valid for emulator, but Admin SDK not set up for emulator.",
			});
		}
		return res.status(401).json({ message: "Unauthorized" }); // Generic unauthorized for other errors
	}
};

// Optional: role-based middleware
export const requireRole = (role) => (req, res, next) => {
	if (req.user?.role !== role) {
		return res.status(403).json({ message: "Forbidden: Role mismatch" });
	}
	next();
};
