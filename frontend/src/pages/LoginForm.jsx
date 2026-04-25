// frontend/src/pages/LoginForm.jsx

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react"; // Import useEffect

import { Button } from "../components/ui/button"; // Adjusted path to relative
import { Input } from "../components/ui/input"; // Adjusted path to relative
import { Label } from "../components/ui/label"; // Adjusted path to relative
import { cn } from "../lib/utils"; // Adjusted path to relative (for tailwind-merge/clsx)
import { useAuthStore } from "../store/authStore";
// Adjusted path to relative

const LoginForm = ({ className, ...props }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState(null); // State for displaying login errors
  const [isLoading, setIsLoading] = useState(false); // State for loading indicator
  const [forgotMessage, setForgotMessage] = useState(null);

  const handleForgotPassword = async () => {
    if (!email) {
      setLoginError("Enter your email first, then click Forgot Password.");
      return;
    }
    try {
      setLoginError(null);
      await forgotPassword(email);
      setForgotMessage("Check your email for the reset link.");
    } catch (error) {
      setForgotMessage(null);
      setLoginError(error.message);
    }
  };

  // Get login action, and auth state from Zustand store
  const { login, isAuthenticated, user, forgotPassword } = useAuthStore();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError(null);
    setForgotMessage(null);
    setIsLoading(true);

    if (!email || !password) {
      setLoginError("Please fill in both email and password.");
      setIsLoading(false);
      return;
    }

    if (!email || !password) {
      setLoginError("Please fill in both email and password.");
      setIsLoading(false);
      return;
    }

    try {
      // Call the login action from your Zustand store
      const { success, message } = await login(email, password);
      console.log("Frontend: Login attempt result:", message);

      // Navigation will be handled by the useEffect below, which reacts to isAuthenticated and user.role
      // once the onIdTokenChanged listener updates the store.
    } catch (error) {
      console.error("Frontend: Login failed:", error);
      setLoginError(
        error.message || "An unexpected error occurred during login.",
      );
    } finally {
      setIsLoading(false); // End loading indicator
    }
  };

  // Effect to handle navigation after successful authentication
  // This watches the isAuthenticated and user.role state from Zustand
  useEffect(() => {
    if (isAuthenticated && user?.role) {
      // Check if authenticated and user role is available
      if (user.role === "applicant") {
        navigate("/user/applicant", { replace: true });
      } else if (user.role === "employee") {
        navigate("/user/employee", { replace: true });
      } else if (user.role === "hr") {
        navigate("/hr/dashboard", { replace: true });
      } else {
        // Fallback for unexpected roles or if role is not yet set
        navigate("/", { replace: true });
      }
    }
  }, [isAuthenticated, user, navigate]); // Dependencies: re-run when these states change

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className={cn("flex flex-col gap-6", className)} {...props}>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center">
                Login to your account
              </CardTitle>
              <CardDescription className="text-center text-gray-600">
                Enter your email and password below to login
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin}>
                <div className="flex flex-col gap-6">
                  {/* Email Input */}
                  <div className="grid gap-3">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      onChange={(e) => setEmail(e.target.value)}
                      id="email"
                      type="email"
                      placeholder="example@mail.com"
                      required
                      value={email} // Controlled component
                      className="rounded-md"
                    />
                  </div>
                  {/* Password Input */}
                  <div className="grid gap-3">
                    <div className="flex items-center">
                      <Label htmlFor="password">Password</Label>
                      <a
                        onClick={handleForgotPassword}
                        className="ml-auto inline-block text-sm text-blue-600 underline-offset-4 hover:underline cursor-pointer"
                      >
                        Forgot your password?
                      </a>
                    </div>
                    <Input
                      onChange={(e) => setPassword(e.target.value)}
                      id="password"
                      type="password"
                      required
                      value={password} // Controlled component
                      className="rounded-md"
                    />
                  </div>
                  {/* Display Login Error */}
                  {loginError && (
                    <p className="text-red-600 text-sm text-center font-medium mt-2">
                      {loginError}
                    </p>
                  )}
                  {forgotMessage && (
                    <p className="text-green-600 text-sm text-center font-medium mt-2">
                      {forgotMessage}
                    </p>
                  )}
                  {/* Login and Google Login Buttons */}
                  <div className="flex flex-col gap-3">
                    <Button
                      type="submit"
                      className="w-full rounded-md"
                      disabled={isLoading}
                    >
                      {isLoading ? "Logging in..." : "Login"}
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full rounded-md"
                      disabled={isLoading}
                    >
                      Login with Google
                    </Button>
                  </div>
                </div>
                {/* Submit Application Link */}
                <div className="mt-6 text-center text-sm text-gray-700">
                  Get started with your application.{" "}
                  <Link
                    to="/apply-now"
                    className="underline underline-offset-4 text-blue-600 hover:text-blue-800"
                  >
                    Apply here.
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

export default LoginForm;
