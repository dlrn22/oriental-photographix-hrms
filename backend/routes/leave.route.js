// routes/leaveRoutes.js

import {
	getLeaveBalance,
	submitLeaveRequest,
} from "../controllers/leave.controller.js";

import express from "express";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

// Submit leave request (authenticated)
router.post("/request", requireAuth, submitLeaveRequest);

// Get leave balance (authenticated)
router.get("/balance", requireAuth, getLeaveBalance);

export default router;
