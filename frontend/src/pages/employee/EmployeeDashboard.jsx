import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "../../components/ui/card";
import React, { useEffect, useState } from "react";

import { Button } from "../../components/ui/button";
import EmployeeNavbar from "../../components/employee/EmployeeNavbar";
import LeaveRequestForm from "./LeaveRequestForm";
import { useAuthStore } from "../../store/authStore";
import { useLeaveStore } from "../../store/leaveStore";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

const EmployeeDashboard = () => {
	const navigate = useNavigate();
	// Use useParams to get the 'id' from the URL
	const { id } = useParams();

	// Get token from authStore
	const token = useAuthStore((state) => state.token);

	// Set token in leaveStore for authorized API requests
	const setLeaveToken = useLeaveStore((state) => state.setToken);

	// Local state for employee info, leave balance, loading and errors
	const [employee, setEmployee] = useState(null);
	const [leaveBalance, setLeaveBalance] = useState({});
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		// Only fetch leave balance if token is available
		if (!token) return;

		// Inject token into leaveStore
		setLeaveToken(token);

		const fetchLeaveBalance = async () => {
			try {
				const response = await fetch(
					"http://localhost:5000/api/leave/balance",
					{
						method: "GET",
						headers: {
							"Content-Type": "application/json",
							Authorization: `Bearer ${token}`,
						},
					}
				);

				if (!response.ok) {
					const errData = await response.json();
					throw new Error(errData.message || "Failed to fetch leave balance");
				}

				const data = await response.json();
				setLeaveBalance(data.leaveBalance || {});
			} catch (err) {
				console.error("Frontend: Error fetching leave balance:", err);
				setError(err.message);
			} finally {
				setLoading(false);
			}
		};

		fetchLeaveBalance();
	}, [token, setLeaveToken]); // ✅ Depend only on token and setter

	if (loading) return <div className="p-6">Loading dashboard...</div>;
	if (error) return <div className="p-6 text-red-600">Error: {error}</div>;

	return (
		<>
			<EmployeeNavbar />
			<div className="p-6 space-y-6">
				<h1 className="text-3xl font-bold">
					Welcome, {employee?.name || "Employee"}!
				</h1>

				{/* Leave Balance */}
				<Card>
					<CardHeader>
						<CardTitle>Leave Balance</CardTitle>
					</CardHeader>
					<CardContent>
						{Object.keys(leaveBalance).length === 0 ? (
							<p className="text-gray-500">No leave records found.</p>
						) : (
							<ul className="space-y-2">
								{Object.entries(leaveBalance).map(([type, stats]) => (
									<li key={type} className="border p-3 rounded-md">
										<p className="font-semibold capitalize">{type}</p>
										<p>Total: {stats.total}</p>
										<p>Approved: {stats.approved}</p>
										<p>Pending: {stats.pending}</p>
										<p>Rejected: {stats.rejected}</p>
									</li>
								))}
							</ul>
						)}
					</CardContent>
				</Card>

				{/* Pending Approvals */}
				<Card>
					<CardHeader>
						<CardTitle>Pending Approvals</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-gray-500">You have no pending approvals.</p>
					</CardContent>
				</Card>

				{/* Quick Actions */}
				<Card>
					<CardHeader>
						<CardTitle>Quick Actions</CardTitle>
					</CardHeader>
					<CardContent className="flex flex-col sm:flex-row gap-3">
						{/* Replaced the "Submit Leave Request" button with LeaveRequestForm */}
						<Button
							className="w-full sm:w-auto"
							onClick={() => navigate("/user/employee/leave-request")}
						>
							Submit Leave Request
						</Button>

						<Button className="w-full sm:w-auto" variant="outline">
							View Profile
						</Button>
						<Button className="w-full sm:w-auto" variant="secondary">
							Update Personal Info
						</Button>
					</CardContent>
				</Card>
			</div>
		</>
	);
};

export default EmployeeDashboard;
