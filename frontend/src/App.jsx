// frontend/src/App.jsx

import { Navigate, Route, Routes } from "react-router-dom";
import React, { useEffect } from "react";

import ApplicantProfile from "./pages/applicant/ApplicantProfile";
import CompleteProfile from "./pages/applicant/CompleteProfile";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import HRApplicantProfile from "./pages/hr/HRApplicantProfile";
import HRApplicants from "./pages/hr/HRApplicants";
import HRDashboard from "./pages/hr/HRDashboard"; // HR Dashboard page
import HREmployeeProfile from "./pages/hr/HREmployeeProfile";
import HREmployees from "./pages/hr/HREmployees";
import HRLeaveRequests from "./pages/hr/HRLeaveRequests";
import LeaveRequestForm from "./pages/employee/LeaveRequestForm";
import LoginForm from "./pages/LoginForm";
import ApplicationSuccess from "./pages/ApplicationSuccess";
import SignupForm from "./pages/SignupForm";
import { useAuthStore } from "./store/authStore"; // Zustand auth store

const App = () => {
  // Get authentication states from your Zustand store
  const { isAuthenticated, user, isAuthLoading, initializeAuth } =
    useAuthStore();

  // Initialize the auth listener once when the app mounts
  useEffect(() => {
    // This will set up the onIdTokenChanged listener and handle initial auth state.
    const unsubscribe = initializeAuth();
    // Return the unsubscribe function for cleanup when the component unmounts
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [initializeAuth]); // Depend on initializeAuth to ensure it's called

  // Show a loading indicator while the authentication state is being determined
  // This prevents flickering or unauthorized access before the listener has run
  if (isAuthLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-lg font-medium text-gray-700">
        Loading application...
      </div>
    );
  }

  return (
    <Routes>
      {/* Public Routes - Accessible to everyone */}
      <Route path="/login" element={<LoginForm />} />
      <Route path="/apply-now" element={<CompleteProfile />} />
      <Route path="/application-success" element={<ApplicationSuccess />} />
      {/* <Route path="/asdasd" element={<HRDashboard />} /> */}

      {/* Conditional Redirects for Authenticated Users */}
      {/* If authenticated, trying to access login/signup redirects them to their dashboard */}
      {isAuthenticated && (
        <>
          <Route
            path="/login"
            element={
              <Navigate
                to={user?.role === "hr" ? "/hr/dashboard" : "/"}
                replace
              />
            }
          />
          <Route
            path="/apply-now"
            element={
              <Navigate
                to={user?.role === "hr" ? "/hr/dashboard" : "/"}
                replace
              />
            }
          />
        </>
      )}

      {/* Protected Routes - Only accessible if isAuthenticated is true */}
      {isAuthenticated ? (
        <>
          {/* Default route after login, navigates based on user role */}
          <Route
            path="/"
            element={
              <Navigate
                to={user?.role === "hr" ? "/hr/dashboard" : "/user/applicant"}
                replace
              />
            }
          />

          {/* Applicant Routes */}
          {user?.role === "applicant" && (
            <>
              <Route path="/user/applicant" element={<ApplicantProfile />} />
              <Route
                path="/user/applicant/complete-profile"
                element={<CompleteProfile />}
              />
              {/* Add other applicant-specific routes here */}
            </>
          )}

          {/* Employee Routes */}
          {user?.role === "employee" && (
            <>
              <Route path="/user/employee" element={<EmployeeDashboard />} />
              <Route
                path="/user/employee/leave-request"
                element={<LeaveRequestForm />}
              />
              // Add other employee-specific routes here
            </>
          )}

          {/* HR Routes */}
          {user?.role === "hr" && (
            <>
              // Add other HR-specific routes here
              <Route path="/hr/dashboard" element={<HRDashboard />} />
              <Route path="/hr/applicants" element={<HRApplicants />} />
              <Route
                path="/hr/applicant/:id"
                element={<HRApplicantProfile />}
              />
              <Route path="/hr/leave-requests" element={<HRLeaveRequests />} />
              <Route path="/hr/employees" element={<HREmployees />} />
              <Route path="/hr/employee/:id" element={<HREmployeeProfile />} />
            </>
          )}

          {/* Catch-all for authenticated users trying to access routes they don't have permission for */}
          {/* Redirects them to their default dashboard */}
          <Route
            path="*"
            element={
              <Navigate
                to={user?.role === "hr" ? "/hr/dashboard" : "/"}
                replace
              />
            }
          />
        </>
      ) : (
        // Redirect unauthenticated users to the login page for any protected route
        <Route path="*" element={<Navigate to="/login" replace />} />
      )}
    </Routes>
  );
};

export default App;
