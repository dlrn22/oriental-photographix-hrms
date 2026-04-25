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
		<nav className="w-full px-4 md:px-6 py-4 border-b bg-white flex items-center justify-between shadow-sm">
			{/* Left: Logo + App Name */}
			<div className="flex items-center gap-2 sm:gap-3">
				<img
					src={companyLogo}
					alt="Company Logo"
					className="h-6 sm:h-8 w-auto object-contain"
				/>
				<span className="text-lg sm:text-xl font-semibold text-gray-800">
					Applicant Portal
				</span>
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
	);
};

export default ApplicantNavbar;
