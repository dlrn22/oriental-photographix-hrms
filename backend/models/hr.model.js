// backend/models/hr.model.js

import mongoose from "mongoose";

const hrSchema = new mongoose.Schema(
	{
		userID: {
			// Should be ObjectId to ref User
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			unique: true,
			ref: "User",
		},
		branch: {
			type: String,
			required: true,
		},
		position: {
			type: String,
			default: "HR Employee",
		},
		contactNumber: {
			type: String,
		},
		permissions: {
			type: [String], // Array of strings for permissions
			default: ["view_applicants", "manage_interviews", "approve_leaves"],
		},
	},
	{ timestamps: true }
);

const Hr = mongoose.model("Hr", hrSchema);
export default Hr;
