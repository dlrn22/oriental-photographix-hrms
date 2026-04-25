import React, { useState } from "react";

import { Button } from "../../components/ui/button";
import EmployeeNavbar from "../../components/employee/EmployeeNavbar";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { toast } from "sonner";
import { useLeaveStore } from "../../store/leaveStore";
import { useNavigate } from "react-router-dom";

const LeaveRequestForm = () => {
	const navigate = useNavigate();

	// Form state
	const [leaveType, setLeaveType] = useState("");
	const [startDate, setStartDate] = useState("");
	const [endDate, setEndDate] = useState("");
	const [reason, setReason] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);

	// leaveStore action
	const submitLeaveRequest = useLeaveStore((state) => state.submitLeaveRequest);

	// Updated leave types
	const leaveOptions = [
		"Sick Leave",
		"Vacation Leave",
		"Paternity Leave",
		"Maternity Leave",
		"Maternity Notification",
	];

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!leaveType || !startDate || !endDate || !reason) {
			toast.error("Please fill in all fields.");
			return;
		}

		setIsSubmitting(true);

		const leaveData = { type: leaveType, startDate, endDate, reason };

		try {
			const { success, message } = await submitLeaveRequest(leaveData);
			if (success) {
				toast.success("Leave request submitted successfully!");
				// Redirect back to dashboard after submission
				navigate("/employee/leave-request");
			} else {
				toast.error(message || "Failed to submit leave request.");
			}
		} catch (err) {
			console.error("Error submitting leave request:", err);
			toast.error("An unexpected error occurred.");
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<>
			<EmployeeNavbar />
			<div className="p-6 max-w-md mx-auto space-y-6">
				<h1 className="text-2xl font-bold">Submit Leave Request</h1>
				<form onSubmit={handleSubmit} className="space-y-4">
					{/* Leave Type Dropdown */}
					<div className="grid gap-2">
						<Label htmlFor="leaveType">Leave Type</Label>
						<select
							id="leaveType"
							value={leaveType}
							onChange={(e) => setLeaveType(e.target.value)}
							className="border rounded-md p-2"
							required
						>
							<option value="" disabled>
								Select leave type
							</option>
							{leaveOptions.map((type) => (
								<option key={type} value={type}>
									{type}
								</option>
							))}
						</select>
					</div>

					<div className="grid gap-2">
						<Label htmlFor="startDate">Start Date</Label>
						<Input
							id="startDate"
							type="date"
							value={startDate}
							onChange={(e) => setStartDate(e.target.value)}
							required
						/>
					</div>

					<div className="grid gap-2">
						<Label htmlFor="endDate">End Date</Label>
						<Input
							id="endDate"
							type="date"
							value={endDate}
							onChange={(e) => setEndDate(e.target.value)}
							required
						/>
					</div>

					<div className="grid gap-2">
						<Label htmlFor="reason">Reason</Label>
						<Textarea
							id="reason"
							placeholder="Reason for leave"
							value={reason}
							onChange={(e) => setReason(e.target.value)}
							required
						/>
					</div>

					<Button type="submit" disabled={isSubmitting} className="w-full">
						{isSubmitting ? "Submitting..." : "Submit Leave Request"}
					</Button>
				</form>
			</div>
		</>
	);
};

export default LeaveRequestForm;
