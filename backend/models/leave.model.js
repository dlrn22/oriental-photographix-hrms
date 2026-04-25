// models/Leave.js

import mongoose from "mongoose";

const leaveSchema = new mongoose.Schema(
	{
		employee: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		type: { type: String, required: true }, // e.g., Sick Leave, Vacation
		startDate: { type: Date, required: true },
		endDate: { type: Date, required: true },
		reason: { type: String, required: true },
		status: {
			type: String,
			enum: ["pending", "approved", "rejected"],
			default: "pending",
		},
	},
	{ timestamps: true }
);

const Leave = mongoose.model("Leave", leaveSchema);

export default Leave;
