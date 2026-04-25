// backend/models/document.model.js

import mongoose from "mongoose";

const documentSchema = new mongoose.Schema({
	applicant: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "Applicant",
		required: true,
	},
	docType: {
		type: String,
		enum: ["resume", "leave", "certificate"],
		required: true,
	},
	docURL: { type: String, required: true },
	uploadedAt: { type: Date, default: Date.now },
});

const Document = mongoose.model("Document", documentSchema);
export default Document;
