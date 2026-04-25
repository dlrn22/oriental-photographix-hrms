// frontend/src/store/leaveStore.js

import { create } from "zustand";

/**
 * leaveStore manages leave-related actions and state
 */
export const useLeaveStore = create((set, get) => ({
	// Optional: store token if needed
	token: null,

	// Optional: local leave requests cache
	leaveRequests: [],

	/**
	 * submitLeaveRequest
	 * @param {Object} leaveData - { type, startDate, endDate, reason }
	 */
	submitLeaveRequest: async (leaveData) => {
		const token = get().token; // Get token from store

		try {
			const response = await fetch("http://localhost:5000/api/leave/request", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
				body: JSON.stringify(leaveData),
			});

			const data = await response.json();

			if (!response.ok) {
				throw new Error(data.message || "Failed to submit leave request");
			}

			// Optionally update local state
			set((state) => ({
				leaveRequests: [...state.leaveRequests, data.leaveRequest || data],
			}));

			return { success: true, data: data.leaveRequest || data };
		} catch (error) {
			console.error("leaveStore: Error submitting leave request:", error);
			return { success: false, message: error.message };
		}
	},

	/**
	 * Optional: set token manually if not using authStore
	 */
	setToken: (newToken) => set({ token: newToken }),
}));
