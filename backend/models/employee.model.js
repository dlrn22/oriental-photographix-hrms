// backend/models/employee.model.js

import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User", // References the User model
			required: true,
			unique: true, // One employee profile per user
		},
		branch: {
			type: String,
			required: true,
		},
		department: {
			type: String,
			required: true,
		},
		position: {
			type: String,
			required: true,
		},
		hireDate: {
			type: Date,
			required: true,
		},
	},
	{ timestamps: true }
);

const Employee = mongoose.model("Employee", employeeSchema);
export default Employee;
