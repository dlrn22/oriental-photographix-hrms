import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link, useLocation } from "react-router-dom";

import { Button } from "@/components/ui/button";
import React from "react";
import companyLogo from "@/assets/Orientel-Logo-White-BG.jpg";
import { useAuthStore } from "@/store/authStore";
import { useNavigate } from "react-router-dom";

const HRNavbar = () => {
	const navigate = useNavigate();
	const logout = useAuthStore((state) => state.logout);
	const location = useLocation();

	const handleLogout = async () => {
		await logout();
		navigate("/login");
	};

	// Helper function to check if a path is active
	// For dashboard, we want an exact match. For others, we check if the path starts with the base route.
	const isActive = (path) => {
		if (path === "/hr/dashboard") {
			return location.pathname === path;
		}
		return location.pathname.startsWith(path);
	};

	// Determine the text for the dropdown button based on the current path, including sub-routes
	const getButtonText = () => {
		if (location.pathname.startsWith("/hr/dashboard")) {
			return "Home";
		}
		if (
			location.pathname.startsWith("/hr/applicants") ||
			location.pathname.startsWith("/hr/applicant")
		) {
			return "Applicants";
		}
		if (location.pathname.startsWith("/hr/leave-requests")) {
			return "Leave Requests";
		}
		if (
			location.pathname.startsWith("/hr/employees") ||
			location.pathname.startsWith("/hr/employee")
		) {
			return "Employees";
		}
		// Default text if no main HR route matches
		return "Navigation";
	};

	return (
		<div>
			<nav className="bg-blue-900 text-white px-6 py-3 flex items-center border-b shadow-sm justify-between">
				<div className="flex space-x-6 items-center">
					<img
						src={companyLogo}
						alt="Company Logo"
						className="h-6 sm:h-8 w-auto object-contain"
					/>
					<span className="font-semibold">HR Portal</span>

					{/* Navigation Dropdown */}
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							{/* The button's text is now dynamic */}
							<Button
								variant="ghost"
								className="text-white hover:text-white hover:bg-blue-800 focus:outline-none"
							>
								{getButtonText()} ▾
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="start">
							<DropdownMenuItem asChild>
								<Link
									to="/hr/dashboard"
									className={
										isActive("/hr/dashboard") ? "font-bold text-blue-700" : ""
									}
								>
									Home
								</Link>
							</DropdownMenuItem>
							<DropdownMenuItem asChild>
								<Link
									to="/hr/applicants"
									className={
										isActive("/hr/applicants") ? "font-bold text-blue-700" : ""
									}
								>
									Applicants
								</Link>
							</DropdownMenuItem>
							<DropdownMenuItem asChild>
								<Link
									to="/hr/employees"
									className={
										isActive("/hr/employees") ? "font-bold text-blue-700" : ""
									}
								>
									Employees
								</Link>
							</DropdownMenuItem>
							<DropdownMenuItem asChild>
								<Link
									to="/hr/leave-requests"
									className={
										isActive("/hr/leave-requests")
											? "font-bold text-blue-700"
											: ""
									}
								>
									Leave Requests
								</Link>
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</div>

				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Avatar className="cursor-pointer h-8 w-8 sm:h-9 sm:w-9">
							<AvatarFallback>HR</AvatarFallback>
						</Avatar>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end">
						<DropdownMenuItem asChild>
							<Link to="/hr/settings">Settings</Link>
						</DropdownMenuItem>
						<DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</nav>

			{/* This second nav can be simplified or removed if not needed for specific content */}
			<nav className="w-full px-4 md:px-6 py-4 border-b bg-white flex items-center justify-between shadow-sm">
				<div className="flex items-center gap-2 sm:gap-3">
					<span className="text-lg sm:text-xl font-semibold text-gray-800">
						HR Portal
					</span>
				</div>
			</nav>
		</div>
	);
};

export default HRNavbar;
