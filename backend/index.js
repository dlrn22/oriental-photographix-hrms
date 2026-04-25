// backend/index.js

import applicantRoute from "./routes/applicant.route.js";
import authRoutes from "./routes/auth.route.js";
import { connectDB } from "./config/db.js";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { fileURLToPath } from "url";
import hrRoutes from "./routes/hr.route.js";
import { initializeFirebaseAdmin } from "./config/firebaseAdmin.js";
import leaveRoutes from "./routes/leave.route.js";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const backendEnvPath = path.resolve(__dirname, ".env");

// 1. Load environment variables from the root .env file (for MONGO_URI, PORT)
dotenv.config({ path: path.resolve(projectRoot, ".env") });

// 2. Load environment variables from the backend/.env file (for Firebase emulator hosts, FIREBASE_PROJECT_ID)
dotenv.config({ path: backendEnvPath });

// Import your configuration files

// Import your routes

// --- Verify Environment Variables are Loaded ---
console.log("Backend: Loaded MONGO_URI:", process.env.MONGO_URI ? "YES" : "NO");
console.log("Backend: Loaded PORT:", process.env.PORT ? "YES" : "NO");
console.log(
	"Backend: Loaded FIREBASE_PROJECT_ID:",
	process.env.FIREBASE_PROJECT_ID ? "YES" : "NO"
);
console.log(
	"Backend: Loaded FIREBASE_AUTH_EMULATOR_HOST:",
	process.env.FIREBASE_AUTH_EMULATOR_HOST ? "YES" : "NO"
);
console.log(
	"Backend: Loaded FIRESTORE_EMULATOR_HOST:",
	process.env.FIRESTORE_EMULATOR_HOST ? "YES" : "NO"
);
console.log(
	"Backend: Loaded FIREBASE_STORAGE_EMULATOR_HOST:",
	process.env.FIREBASE_STORAGE_EMULATOR_HOST ? "YES" : "NO"
);

// Initialize Firebase Admin SDK
initializeFirebaseAdmin();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(
	cors({
		origin: "http://localhost:5173",
		credentials: true,
	})
);
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/hr", hrRoutes);
app.use("/api/applicant", applicantRoute);
app.use("/api/leave", leaveRoutes);

// Basic root route
app.get("/", (req, res) => {
	res.send("HRMS Backend API is running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
