import { create } from "zustand";

export const useResumeStore = create((set) => ({
	resumeURL: null,
	uploading: false,
	error: null,

	uploadResume: async (file, userID, name) => {
		try {
			const formData = new FormData();
			formData.append("resume", file);
			formData.append("userID", userID);
			formData.append("name", name);

			const res = await fetch("/api/applicant/upload-resume", {
				method: "POST",
				body: formData,
			});

			let data;
			try {
				data = await res.json(); // Try to parse JSON
			} catch (err) {
				throw new Error("Unexpected response from server.");
			}

			if (!res.ok) {
				throw new Error(data?.message || "Upload failed.");
			}

			set({ resumeURL: data.docURL });
			// toast.success("Resume uploaded successfully!");
		} catch (err) {
			console.error("Upload error:", err);
			set({ error: err.message || "Upload failed" });
		}
	},
	clearResume: () => {
		set({ resumeURL: null, uploading: false, error: null });
	},
}));

export default useResumeStore;
