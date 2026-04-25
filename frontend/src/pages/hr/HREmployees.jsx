// frontend/src/pages/hr/HREmployees.jsx

import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../../components/ui/card";
import React, { useEffect, useState } from "react";
import {
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "../../components/ui/table";

import HRNavbar from "../../components/hr/HRNavbar";
import { Link } from "react-router-dom";
import useAuthStore from "../../store/authStore";

const HREmployees = () => {
	const [employees, setEmployees] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	const token = useAuthStore((state) => state.token); // get token from Zustand

	useEffect(() => {
		const fetchEmployees = async () => {
			if (!token) {
				setLoading(false);
				setError("No token found. Please log in.");
				return;
			}

			try {
				const response = await fetch(
					"http://localhost:5000/api/hr/dashboard/employees",
					{
						method: "GET",
						headers: {
							"Content-Type": "application/json",
							Authorization: `Bearer ${token}`, // Send token for auth
						},
					}
				);

				if (!response.ok) {
					const errorData = await response.json();
					throw new Error(errorData.message || "Failed to fetch employees.");
				}

				const data = await response.json();
				setEmployees(data.employees);
			} catch (err) {
				console.error("Error fetching employees:", err);
				setError(err.message);
			} finally {
				setLoading(false);
			}
		};

		fetchEmployees();
	}, [token]);

	if (loading) return <div className="p-4 md:p-8">Loading employees...</div>;
	if (error)
		return <div className="p-4 md:p-8 text-red-600">Error: {error}</div>;

	return (
		<>
			<HRNavbar />
			<div className="p-4 md:p-8">
				<Card>
					<CardHeader>
						<CardTitle className="text-2xl font-bold">Employees</CardTitle>
						<CardDescription>Overview of all employees.</CardDescription>
					</CardHeader>
					<CardContent>
						{employees.length === 0 ? (
							<p className="text-center text-gray-500">No employees found.</p>
						) : (
							<Table>
								<TableCaption>A list of all employees.</TableCaption>
								<TableHeader className="bg-blue-300 hover:bg-blue-300">
									<TableRow>
										<TableHead className="text-blue-900">Name</TableHead>
										<TableHead className="text-blue-900">Branch</TableHead>
										<TableHead className="text-blue-900">Department</TableHead>
										<TableHead className="text-blue-900">Position</TableHead>
										<TableHead className="text-right text-blue-900">
											Hire Date
										</TableHead>
									</TableRow>
								</TableHeader>
								<TableBody>
									{employees.map((employee, index) => (
										<TableRow
											key={employee.id}
											className={
												index % 2 === 0
													? "bg-white hover:bg-gray-200"
													: "bg-blue-100 hover:bg-blue-200"
											}
										>
											<TableCell className="font-medium">
												<Link
													to={`/hr/employee/${employee.id}`}
													className="text-blue-600 hover:underline cursor-pointer"
												>
													{employee.name}
												</Link>
											</TableCell>
											<TableCell>{employee.branch}</TableCell>
											<TableCell>{employee.department}</TableCell>
											<TableCell>{employee.position}</TableCell>
											<TableCell className="text-right">
												{new Date(employee.hireDate).toLocaleDateString()}
											</TableCell>
										</TableRow>
									))}
								</TableBody>
							</Table>
						)}
					</CardContent>
				</Card>
			</div>
		</>
	);
};

export default HREmployees;
