// backend/controllers/applicant.controller.js

import Applicant from "../models/applicant.model.js";
import Document from "../models/document.model.js";
import User from "../models/user.model.js";
import fs from "fs";
import { storage } from "../config/firebaseAdmin.js"; // Import 'storage' (the bucket)
import { v4 as uuidv4 } from "uuid";

export const completeProfile = async (req, res) => {
  console.log("Received request to complete profile:", req.body);

  try {
    const {
      name,
      email,
      address,
      contactNumber,
      birthdate,
      gender,
      role,
      positionApplied,
      branch,
      skills,
      interviewType,
      education,
    } = req.body;

    // Validate required fields
    if (
      !name ||
      !email ||
      !address ||
      !contactNumber ||
      !birthdate ||
      !gender ||
      !role ||
      !positionApplied ||
      !branch ||
      !skills ||
      !interviewType ||
      !education
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Validate role
    const validRoles = ["admin", "hr", "employee", "applicant"];
    if (!validRoles.includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    // Find and update the User by firebaseUID
    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name,
        email,
        role: "applicant",
      });
    }

    // Create or update Applicant profile
    const applicantData = {
      userId: user._id, // Use userId (lowercase) to match model
      address,
      contactNumber,
      birthdate,
      gender,
      education,
      positionApplied,
      interviewType,
      branch,
      skills,
      applicationStatus: "pending", // Default status for new applicants
    };

    console.log("Applicant data to be saved:", applicantData);

    const applicant = await Applicant.findOneAndUpdate(
      { userId: user._id }, // Use userId (lowercase) to match model
      applicantData,
      { upsert: true, new: true, runValidators: true },
    );

    return res.status(200).json({
      message: "Profile updated successfully",
      user,
      applicant,
    });
  } catch (error) {
    console.error("Error updating profile:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const uploadResume = async (req, res) => {
  try {
    // Assuming req.user is set by requireAuth middleware
    const firebaseUID = req.user.uid;
    const user = await User.findOne({ firebaseUID });

    if (!user) {
      return res
        .status(404)
        .json({ message: "Authenticated user not found in database." });
    }

    const file = req.file; // Multer will attach the file here
    const name = user.name || user.email; // Use user's name or email for file naming
    const uniqueId = uuidv4();

    if (!file) {
      return res.status(400).json({ message: "No file uploaded." });
    }

    // Ensure applicant exists (or create if this is part of initial profile completion)
    let applicant = await Applicant.findOne({ userId: user._id });
    if (!applicant) {
      // If applicant profile doesn't exist yet, you might want to create a basic one
      // Or ensure completeProfile is called before uploadResume
      return res.status(404).json({
        message:
          "Applicant profile not found for this user. Please complete your profile first.",
      });
    }

    // Sanitize filename
    const safeName = name
      ? name
          .trim()
          .replace(/\s+/g, "-")
          .replace(/[^a-zA-Z0-9_-]/g, "")
      : "Unknown-User";

    const fileName = `${safeName}-Resume-${uniqueId}.pdf`;
    const destination = `documents/applicant/resumes/${fileName}`;

    // Upload to Firebase Storage (Admin SDK)
    // The 'storage' object is the default bucket from firebaseAdmin.js
    await storage.upload(file.path, {
      destination,
      metadata: {
        contentType: "application/pdf",
      },
      public: true, // Make the file publicly accessible
    });

    // Construct the public download URL
    // storage.name gives the bucket name
    const downloadURL = `https://storage.googleapis.com/${storage.name}/${destination}`;

    // Create a new Document entry in MongoDB
    const document = await Document.create({
      applicant: applicant._id, // Link to the applicant profile
      docType: "resume",
      docURL: downloadURL,
    });

    // Add the document reference to the applicant's documents array
    await Applicant.findByIdAndUpdate(applicant._id, {
      $push: { documents: document._id },
    });

    // Clean up the temporary file uploaded by Multer
    fs.unlinkSync(file.path);

    res.status(200).json({
      message: "Resume uploaded successfully",
      docURL: downloadURL,
      documentId: document._id,
    });
  } catch (error) {
    console.error("Upload failed:", error);
    // Check if the error is due to file system (e.g., multer temp file)
    if (error.code === "ENOENT" && error.path === req.file?.path) {
      console.error("Multer temp file not found for cleanup:", req.file.path);
    }
    res.status(500).json({
      message: "Server error during resume upload",
      error: error.message,
    });
  }
};
