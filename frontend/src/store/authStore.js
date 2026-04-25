// frontend/src/store/authStore.js

import {
  createUserWithEmailAndPassword,
  getAuth,
  onIdTokenChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import { auth } from "../firebase";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import useApplicantStore from "./applicantStore";
import useResumeStore from "./resumeStore";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isAuthLoading: true,

      initializeAuth: () => {
        set({ isAuthLoading: true });

        const unsubscribe = onIdTokenChanged(auth, async (user) => {
          if (user) {
            try {
              const idToken = await user.getIdToken(true);
              console.log(
                "Frontend Auth Listener (PROD): Fetched fresh ID Token.",
              );

              // In production, this URL should point to your live backend server
              const res = await fetch(
                "http://localhost:5000/api/auth/profile",
                {
                  method: "GET",
                  headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${idToken}`,
                  },
                },
              );

              if (!res.ok) {
                console.error(
                  "Frontend Auth Listener (PROD): Failed to fetch user profile from backend. Status:",
                  res.status,
                );
                // In production, any failure here (especially 401) means the session is invalid.
                await signOut(auth);
                set({
                  user: null,
                  token: null,
                  isAuthenticated: false,
                  isAuthLoading: false,
                });
                return;
              }

              const data = await res.json();
              console.log(
                "Frontend Auth Listener (PROD): User profile from backend:",
                data.user,
              );

              set({
                user: data.user,
                token: idToken,
                isAuthenticated: true,
                isAuthLoading: false,
              });
            } catch (error) {
              console.error(
                "Frontend Auth Listener (PROD): Error during token refresh or profile fetch:",
                error,
              );
              // Any error during this critical phase should lead to logout for security
              await signOut(auth);
              set({
                user: null,
                token: null,
                isAuthenticated: false,
                isAuthLoading: false,
              });
            }
          } else {
            console.log("Frontend Auth Listener: No Firebase user logged in.");
            set({
              user: null,
              token: null,
              isAuthenticated: false,
              isAuthLoading: false,
            });
          }
        });

        return unsubscribe;
      },

      login: async (email, password) => {
        try {
          const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password,
          );
          const user = userCredential.user;
          console.log(
            "Frontend: Firebase signInWithEmailAndPassword successful for:",
            user.email,
          );

          const idToken = await user.getIdToken();
          // In production, this URL should point to your live backend server
          const res = await fetch("http://localhost:5000/api/auth/profile", {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${idToken}`,
            },
          });
          const data = await res.json();
          if (!res.ok) {
            throw new Error(
              data.message || "Failed to fetch profile after login.",
            );
          }

          set({
            user: data.user,
            token: idToken,
            isAuthenticated: true,
            isAuthLoading: false,
          });

          return { success: true, message: "Login successful!" };
        } catch (error) {
          console.error("Frontend: Firebase Login Error:", error);
          if (error.code === "auth/invalid-credential") {
            throw new Error("Incorrect email or password.");
          } else if (error.code === "auth/too-many-requests") {
            throw new Error("Too many attempts. Please try again later.");
          } else {
            throw new Error("Something went wrong. Please try again.");
          }
        }
      },

      forgotPassword: async (email) => {
        try {
          await sendPasswordResetEmail(auth, email);
          return { success: true, message: "Password reset email sent!" };
        } catch (error) {
          if (error.code === "auth/invalid-email") {
            throw new Error("Please enter a valid email address.");
          } else if (error.code === "auth/user-not-found") {
            throw new Error("No account found with that email.");
          } else {
            throw new Error("Something went wrong. Please try again.");
          }
        }
      },

      signup: async (name, email, password) => {
        try {
          const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password,
          );
          const firebaseUser = userCredential.user;
          console.log(
            "Frontend: Firebase createUserWithEmailAndPassword successful for:",
            firebaseUser.email,
          );

          const idToken = await firebaseUser.getIdToken();

          // In production, this URL should point to your live backend server
          const res = await fetch(
            "http://localhost:5000/api/auth/firebase-signup",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${idToken}`,
              },
              body: JSON.stringify({ name, email }),
            },
          );

          const data = await res.json();
          if (!res.ok) {
            throw new Error(data.message || "Backend signup failed.");
          }

          console.log("Frontend: Backend signup successful:", data.user);

          set({
            user: data.user,
            token: idToken,
            isAuthenticated: true,
            isAuthLoading: false,
          });

          return {
            success: true,
            message: "Signup successful!",
            user: data.user,
          };
        } catch (error) {
          console.error("Frontend: Signup Error:", error);
          const errorMessage =
            error.message || "An unknown error occurred during signup.";
          throw new Error(errorMessage);
        }
      },

      logout: async () => {
        await signOut(auth);

        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isAuthLoading: false,
        });

        useApplicantStore.getState().clearProfile();
        useResumeStore.getState().clearResume();

        localStorage.removeItem("auth-storage");
        localStorage.removeItem("applicant-info");
        localStorage.removeItem("resume-storage");
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);

export default useAuthStore;
