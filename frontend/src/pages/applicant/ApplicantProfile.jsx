import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";

import ApplicantNavbar from "../../components/applicant/ApplicantNavbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Toaster } from "@/components/ui/sonner";
import useApplicantStore from "../../store/applicantStore";
import useAuthStore from "../../store/authStore";
import { useEffect } from "react";
import useResumeStore from "../../store/resumeStore";

const ApplicantProfile = () => {
	const { user, isAuthenticated } = useAuthStore();
	const { applicantInfo } = useApplicantStore();

	const navigate = useNavigate();

	const { uploadResume, uploading, resumeURL, error } = useResumeStore();

	// Function to handle file upload
	const handleFileChange = async (e) => {
		const file = e.target.files[0];
		if (file && applicantInfo?.userID) {
			await uploadResume(file, applicantInfo.userID, user.name);
		}
	};

	// Redirect to login if not authenticated or user is not an applicant
	useEffect(() => {
		if (!isAuthenticated || !user || user.role !== "applicant") {
			navigate("/login");
		}
	}, [isAuthenticated, user, navigate]);

	// Function to handle logout
	const logout = useAuthStore((state) => state.logout);
	const handleLogout = async () => {
		await logout();
		navigate("/"); // or use navigate("/") if using React Router
	};

	if (!user) {
		return <div>Loading user information...</div>;
	}

	return (
		<div className="w-full">
			<ApplicantNavbar />

			<div className="mt-10 px-4 md:px-6 lg:px-8 space-y-6">
				<div className="text-3xl font-bold">{user?.name} Profile</div>
				<p className="text-muted-foreground">
					Here are your personal and account details.
				</p>

				<Separator />

				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{/* Left Column */}
					<div className="md:col-span-2 space-y-4">
						{[
							["Full Name", user?.name],
							["Email", user?.email],
							["Address", applicantInfo?.address],
							["Contact Number", applicantInfo?.contactNumber],
						].map(([label, value]) => (
							<div key={label}>
								<p className="text-sm text-muted-foreground">{label}</p>
								<p className="text-lg font-medium">{value || "Not provided"}</p>
							</div>
						))}
						<div>
							<p className="text-sm text-muted-foreground">Resume</p>
							{resumeURL ? (
								<a
									href={resumeURL}
									target="_blank"
									rel="noopener noreferrer"
									className="block text-blue-600 underline break-all text-sm"
								>
									View Uploaded Resume
								</a>
							) : (
								<p className="text-sm text-muted-foreground">
									No resume uploaded yet.
								</p>
							)}
							<Label className="block w-full">
								<span className="sr-only">Upload resume</span>
							</Label>
							<input
								type="file"
								accept="application/pdf"
								onChange={handleFileChange}
								disabled={uploading}
								className="block w-full text-sm text-gray-500
                 file:mr-4 file:py-2 file:px-4
                 file:rounded-md file:border-0
                 file:text-sm file:font-semibold
                 file:bg-blue-50 file:text-blue-700
                 hover:file:bg-blue-100"
							/>
							{error && <p className="text-sm text-red-500">{error}</p>}
							{uploading && (
								<p className="text-sm text-gray-500">Uploading...</p>
							)}
						</div>
					</div>

					{/* Right Column - Summary */}
					<div className="bg-white border p-4 rounded-xl shadow-sm space-y-4">
						<h3 className="text-lg font-semibold text-gray-800">
							Application Summary
						</h3>

						{[
							["Position Applied For", applicantInfo?.positionApplied],
							["Application Status", applicantInfo?.applicationStatus],
							["Interview Type", applicantInfo?.interviewType],
							[
								"Interview Schedule",
								applicantInfo?.interviewDate
									? new Date(applicantInfo.interviewDate).toLocaleString()
									: "To be scheduled",
							],
							[
								"Interview Mode",
								["Online", "On-site"].includes(applicantInfo?.interviewType)
									? applicantInfo?.interviewType
									: "TBD",
							],
						].map(([label, value]) => (
							<div key={label}>
								<p className="text-sm text-muted-foreground">{label}</p>
								<p className="text-lg font-medium">{value || "Pending"}</p>
							</div>
						))}

						<Button className="w-full mt-2">Confirm Interview</Button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ApplicantProfile;
