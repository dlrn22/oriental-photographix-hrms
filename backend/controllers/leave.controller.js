// controllers/leaveController.js

import Leave from "../models/leave.model.js";
import User from "../models/user.model.js";

// Submit a leave request
export const submitLeaveRequest = async (req, res) => {
	try {
		const { type, startDate, endDate, reason } = req.body;

		// Basic validation
		if (!type || !startDate || !endDate || !reason) {
			return res.status(400).json({ message: "All fields are required." });
		}

		// Create a new leave request
		const leave = await Leave.create({
			employee: req.user._id, // From auth middleware
			type,
			startDate,
			endDate,
			reason,
		});

		res
			.status(201)
			.json({ message: "Leave request submitted successfully.", leave });
	} catch (error) {
		console.error("Error submitting leave request:", error);
		res.status(500).json({ message: "Internal server error." });
	}
};

// Optional: Get leave balance for employee
export const getLeaveBalance = async (req, res) => {
	try {
		const leaves = await Leave.find({ employee: req.user._id });

		const leaveBalance = {};

		leaves.forEach((leave) => {
			if (!leaveBalance[leave.type]) {
				leaveBalance[leave.type] = {
					total: 0,
					approved: 0,
					pending: 0,
					rejected: 0,
				};
			}
			leaveBalance[leave.type].total += 1;
			leaveBalance[leave.type][leave.status] += 1;
		});

		res.json({ leaveBalance });
	} catch (error) {
		console.error("Error fetching leave balance:", error);
		res.status(500).json({ message: "Internal server error." });
	}
};
