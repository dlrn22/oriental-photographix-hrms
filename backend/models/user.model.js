// backend/models/user.model.js

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
	{
		firebaseUID: {
			type: String,
			required: true,
			unique: true, // Unique Firebase UID
		},
		name: {
			type: String,
			required: true,
		},
		email: {
			type: String,
			required: true,
			unique: true, // Ensure email is unique
			match: /.+\@.+\..+/, // Basic email validation
		},
		role: {
			type: String,
			required: true,
			enum: ["admin", "hr", "employee", "applicant"], // Define possible roles
			default: "applicant", // Default role for new users
		},
	},
	{ timestamps: true } // Adds createdAt and updatedAt timestamps
);

const User = mongoose.model("User", userSchema);
export default User;
