// frontend/src/pages/SignupForm.jsx

import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../components/ui/card";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react"; // Import useEffect

import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { cn } from "../lib/utils";
import { useAuthStore } from "../store/authStore";

const SignupForm = ({ className, ...props }) => {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const navigate = useNavigate();

	const { signup, isAuthenticated, user } = useAuthStore();

	const handleSignup = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError(null);

		const trimmedName = name.trim();
		const trimmedEmail = email.trim();

		if (!trimmedName || !trimmedEmail || !password || !confirmPassword) {
			setError("Please fill in all fields.");
			setLoading(false);
			return;
		}

		if (password !== confirmPassword) {
			setError("Passwords do not match.");
			setLoading(false);
			return;
		}

		try {
			const {
				success,
				message,
				user: signedUpUser,
			} = await signup(trimmedName, trimmedEmail, password);

			if (success) {
				console.log(message, signedUpUser);
				// The useEffect below will handle the navigation once Zustand state updates
			} else {
				setError(message || "Signup failed. Please try again.");
			}
		} catch (err) {
			console.error("Signup error:", err);
			setError(err.message || "An unexpected error occurred during signup.");
		} finally {
			setLoading(false);
		}
	};

	// This useEffect handles the redirection after successful signup
	useEffect(() => {
		if (isAuthenticated && user?.role) {
			if (user.role === "applicant") {
				navigate("/user/applicant/complete-profile", { replace: true });
			}
			// Add other role-based navigations if signup can lead to other roles
		}
	}, [isAuthenticated, user, navigate]);

	return (
		<div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
			<div className="w-full max-w-sm">
				<div className={cn("flex flex-col gap-6", className)} {...props}>
					<Card className="w-full max-w-md">
						<CardHeader>
							<CardTitle className="text-2xl font-bold text-center">
								Create an Account
							</CardTitle>
							<CardDescription className="text-center text-gray-600">
								Sign up to get started
							</CardDescription>
						</CardHeader>
						<CardContent>
							<form onSubmit={handleSignup} className="space-y-6">
								<div className="space-y-2">
									<Label htmlFor="name">Name</Label>
									<Input
										onChange={(e) => setName(e.target.value)}
										id="name"
										type="text"
										placeholder="Your full name"
										required
										value={name}
										disabled={loading}
									/>
								</div>
								<div className="space-y-2">
									<Label htmlFor="email">Email</Label>
									<Input
										onChange={(e) => setEmail(e.target.value)}
										id="email"
										type="email"
										placeholder="you@example.com"
										required
										value={email}
										disabled={loading}
									/>
								</div>
								<div className="space-y-2">
									<Label htmlFor="password">Password</Label>
									<Input
										onChange={(e) => setPassword(e.target.value)}
										id="password"
										type="password"
										placeholder="••••••••"
										required
										value={password}
										disabled={loading}
									/>
								</div>
								<div className="space-y-2">
									<Label htmlFor="confirm-password">Confirm Password</Label>
									<Input
										onChange={(e) => setConfirmPassword(e.target.value)}
										id="confirm-password"
										type="password"
										placeholder="••••••••"
										required
										value={confirmPassword}
										disabled={loading}
									/>
								</div>
								{error && (
									<p className="text-red-600 text-sm text-center font-medium mt-2">
										{error}
									</p>
								)}
								<Button type="submit" className="w-full" disabled={loading}>
									{loading ? "Signing Up..." : "Sign Up"}
								</Button>
								<div className="text-sm text-center text-muted-foreground">
									Already have an account?{" "}
									<Link
										to="/login"
										className="text-primary hover:underline underline-offset-4"
									>
										Log in
									</Link>
								</div>
							</form>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
};

export default SignupForm;
