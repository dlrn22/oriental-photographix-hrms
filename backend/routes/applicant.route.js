// backend/routes/applicant.route.js

import {
  completeProfile,
  uploadResume,
} from "../controllers/applicant.controller.js";

import express from "express";
import { requireAuth } from "../middleware/authMiddleware.js"; // Import requireAuth
import upload from "../middleware/multer.js"; // Assuming multer.js handles file uploads

const router = express.Router();

// Route to complete/update applicant profile
router.post("/complete-profile", completeProfile);

// Route to upload resume (requires authentication and multer for file handling)
router.post(
  "/upload-resume",
  requireAuth,
  upload.single("resume"),
  uploadResume,
); // Protect this route

export default router;
