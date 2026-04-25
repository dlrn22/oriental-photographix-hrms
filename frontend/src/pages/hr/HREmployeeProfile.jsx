// frontend/src/pages/hr/HREmployeeProfile.jsx

import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../../components/ui/card";
import { Link, useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";

import HRNavbar from "../../components/hr/HRNavbar";
import useAuthStore from "../../store/authStore";

const HREmployeeProfile = () => {
	const { id } = useParams(); // Get employee ID from URL
	const token = useAuthStore((state) => state.token);
	const [employee, setEmployee] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const fetchEmployee = async () => {
			if (!token) {
				setError("No token found. Please log in.");
				setLoading(false);
				return;
			}

			try {
				const res = await fetch(
					`http://localhost:5000/api/hr/dashboard/employee/${id}`,
					{
						method: "GET",
						headers: {
							"Content-Type": "application/json",
							Authorization: `Bearer ${token}`,
						},
					}
				);

				if (!res.ok) {
					const errorData = await res.json();
					throw new Error(
						errorData.message || "Failed to fetch employee profile."
					);
				}

				const data = await res.json();
				setEmployee(data.employee);
			} catch (err) {
				console.error("Error fetching employee profile:", err);
				setError(err.message);
			} finally {
				setLoading(false);
			}
		};

		fetchEmployee();
	}, [id, token]);

	if (loading)
		return <div className="p-4 md:p-8">Loading employee profile...</div>;
	if (error)
		return <div className="p-4 md:p-8 text-red-600">Error: {error}</div>;
	if (!employee) return <div className="p-4 md:p-8">Employee not found.</div>;

	return (
		<>
			<HRNavbar />
			<div className="p-4 md:p-8 max-w-3xl mx-auto">
				<Card>
					<CardHeader>
						<CardTitle className="text-2xl font-bold">
							{employee.name}
						</CardTitle>
						<CardDescription>Employee Profile</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div>
								<strong>Email:</strong> {employee.email}
							</div>
							<div>
								<strong>Branch:</strong> {employee.branch}
							</div>
							<div>
								<strong>Department:</strong> {employee.department}
							</div>
							<div>
								<strong>Position:</strong> {employee.position}
							</div>
							<div>
								<strong>Hire Date:</strong>{" "}
								{new Date(employee.hireDate).toLocaleDateString()}
							</div>
						</div>
						<div className="mt-6">
							<Link
								to="/hr/employees"
								className="text-blue-600 hover:underline"
							>
								&larr; Back to Employees
							</Link>
						</div>
					</CardContent>
				</Card>
			</div>
		</>
	);
};

export default HREmployeeProfile;
