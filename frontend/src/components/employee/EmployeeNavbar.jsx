import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import React from "react";
import companyLogo from "@/assets/Orientel-Logo-White-BG.jpg";
import { useAuthStore } from "@/store/authStore";
import { useNavigate } from "react-router-dom";

const ApplicantNavbar = () => {
	const navigate = useNavigate();
	const logout = useAuthStore((state) => state.logout);

	const handleLogout = async () => {
		await logout();
		navigate("/login");
	};
	return (
		<div>
			<nav className="bg-blue-900 text-white px-6 py-3 flex items-center border-b shadow-sm justify-between">
				<div className="flex space-x-6">
					<img
						src={companyLogo}
						alt="Company Logo"
						className="h-6 sm:h-8 w-auto object-contain"
					/>{" "}
					<span className="font-semibold">Employee Portal</span>
					<a href="#" className="hover:underline">
						My Profile
					</a>
					<div className="relative group">
						<button className="hover:underline">Leave Requests ▾</button>
						{/* Dropdown placeholder */}
					</div>
				</div>

				{/* Right: Dropdown for Settings + Logout */}
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Avatar className="cursor-pointer h-8 w-8 sm:h-9 sm:w-9">
							<AvatarFallback>AP</AvatarFallback>
						</Avatar>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end">
						<DropdownMenuItem asChild>
							<Link to="/user/applicant/profile">Settings</Link>
						</DropdownMenuItem>
						<DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</nav>

			<nav className="w-full px-4 md:px-6 py-4 border-b bg-white flex items-center justify-between shadow-sm">
				{/* Left: Logo + App Name */}
				<div className="flex items-center gap-2 sm:gap-3">
					<span className="text-lg sm:text-xl font-semibold text-gray-800">
						Employee Portal
					</span>
				</div>
			</nav>
		</div>
	);
};

export default ApplicantNavbar;
