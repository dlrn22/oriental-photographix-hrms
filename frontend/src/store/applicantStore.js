// frontend/src/store/applicantStore.js

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useAuthStore } from "./authStore"; // Import useAuthStore to get the token

export const useApplicantStore = create(
  persist(
    (set) => ({
      applicantInfo: null,

      completeProfile: async (payload) => {
        try {
          const res = await fetch(
            "http://localhost:5000/api/applicant/complete-profile",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(payload),
            },
          );

          const responseText = await res.text();

          if (!res.ok) {
            console.error(
              "Backend response for completeProfile:",
              res.status,
              responseText,
            );
            let errorMessage = "Failed to complete profile";
            try {
              const errorData = JSON.parse(responseText);
              errorMessage = errorData.message || errorMessage;
            } catch (parseError) {
              // If responseText is not valid JSON, use it as is
              errorMessage = responseText || errorMessage;
            }
            throw new Error(errorMessage);
          }

          const data = JSON.parse(responseText);
          console.log("Profile completed successfully:", data);

          set({ applicantInfo: data.applicant });

          return { success: true, data };
        } catch (error) {
          console.error("Error completing profile:", error);
          return { success: false, message: error.message };
        }
      },

      clearProfile: () => set({ applicantInfo: null }),
    }),

    {
      name: "applicant-info",
      partialize: (state) => ({
        applicantInfo: state.applicantInfo,
      }),
    },
  ),
);

export default useApplicantStore;
