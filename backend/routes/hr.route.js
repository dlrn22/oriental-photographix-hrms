// backend/routes/hr.route.js

import {
	getApplicantById,
	getEmployeeById,
	getEmployees,
	getNewApplicants,
	updateApplicantById,
} from "../controllers/hr.controller.js";

import express from "express";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/dashboard/applicants/new", requireAuth, getNewApplicants);
router.get("/dashboard/applicant/:id", requireAuth, getApplicantById);
router.put("/dashboard/applicant/:id", requireAuth, updateApplicantById);
router.get("/dashboard/employees", requireAuth, getEmployees);
router.get("/dashboard/employee/:id", requireAuth, getEmployeeById);

export default router;
