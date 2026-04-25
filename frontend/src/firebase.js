// frontend/src/firebase.js

import { connectAuthEmulator, getAuth } from "firebase/auth"; // Ensure connectAuthEmulator is imported

import { getStorage } from "firebase/storage";
import { initializeApp } from "firebase/app";

// Your web app's Firebase configuration (REPLACE WITH YOUR ACTUAL VALUES)
// Ensure projectId matches the one in your backend/.env
const firebaseConfig = {
	apiKey: "AIzaSyDmUZbZzjqitykqGhPYVSMD1WLSZW1OYOY",

	authDomain: "capstone2025-9bda5.firebaseapp.com",

	projectId: "capstone2025-9bda5",

	storageBucket: "capstone2025-9bda5.firebasestorage.app",

	messagingSenderId: "964624534026",

	appId: "1:964624534026:web:f8160cf9bf2890024dadf3",

	//measurementId: "G-V79T445H4P",
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Get Firebase Auth instance
const auth = getAuth(app);

/* // CRITICAL: Connect to Firebase Auth Emulator if running on localhost
if (window.location.hostname === "localhost") {
	// Ensure the port matches your Firebase Auth Emulator port (default is 9099)
	connectAuthEmulator(auth, "http://localhost:9099");
	console.log(
		"✅ Frontend: Connected to Firebase Auth Emulator on http://localhost:9099"
	);
} else {
	console.log("Frontend: Not on localhost, not connecting to emulator.");
} */

// NEW DEBUG LOG: Inspect the auth instance itself after potential emulator connection
console.log("DEBUG: Firebase Auth instance after connectAuthEmulator:", auth);

// Get Firebase Storage instance
const storage = getStorage(app);
console.log("Frontend: Firebase initialized.");

export { app, auth, storage };
