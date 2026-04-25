// frontend/src/firebase.js

import { getAuth } from 'firebase/auth'; // Ensure connectAuthEmulator is imported

import { getStorage } from 'firebase/storage';
import { initializeApp } from 'firebase/app';

console.log(import.meta.env);

// Your web app's Firebase configuration (REPLACE WITH YOUR ACTUAL VALUES)
// Ensure projectId matches the one in your backend/.env
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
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
console.log('DEBUG: Firebase Auth instance after connectAuthEmulator:', auth);

// Get Firebase Storage instance
const storage = getStorage(app);
console.log('Frontend: Firebase initialized.');

export { app, auth, storage };
