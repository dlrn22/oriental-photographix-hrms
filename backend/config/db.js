// backend/config/db.js

import mongoose from "mongoose";

// dotenv is loaded in index.js for the whole application

// Function to connect to MongoDB
export const connectDB = async () => {
	// Exporting as named export
	try {
		const conn = await mongoose.connect(process.env.MONGO_URI);
		console.log(`✅ Backend: MongoDB Connected: ${conn.connection.host}`);
	} catch (error) {
		console.error(`❌ Backend: MongoDB Connection Error: ${error.message}`);
		process.exit(1); // Exit process with failure
	}
};
