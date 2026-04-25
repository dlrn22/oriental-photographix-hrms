// backend/models/applicant.model.js

import mongoose from "mongoose";

const applicantSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // References the User model
      required: true,
      unique: true, // One applicant profile per user
    },
    address: {
      type: String,
    },
    contactNumber: {
      type: String,
    },
    birthdate: {
      type: Date,
    },
    gender: {
      type: String,
      enum: ["Male", "Female"],
    },
    education: {
      type: String,
      enum: [
        "High School Graduate",
        "College Undergraduate",
        "College Graduate",
        "Master's Degree",
        "Doctorate",
      ],
    },
    positionApplied: {
      type: String,
    },
    interviewType: {
      type: String,
      enum: ["Face-to-face", "Online"],
    },
    branch: {
      type: String,
    },
    skills: {
      type: String,
    },
    applicationStatus: {
      type: String,
      enum: ["pending", "screened", "interview", "hired", "rejected"],
      default: "pending", // Default status for new applications
    },
    documents: [
      {
        // Array of document references
        type: mongoose.Schema.Types.ObjectId,
        ref: "Document", // References the Document model
      },
    ],
    interviewDate: {
      type: Date,
    },
    notes: {
      type: String,
    },
  },
  { timestamps: true },
); // Adds createdAt and updatedAt

const Applicant = mongoose.model("Applicant", applicantSchema);
export default Applicant;
