// backend/config/firebaseAdmin.js

import admin from "firebase-admin";
import { createRequire } from "node:module";
import { getStorage } from "firebase-admin/storage";

const require = createRequire(import.meta.url);
const serviceAccount = require("./serviceAccountKey.json");

let initializedAdminApp;
let defaultStorageBucket;

const initializeFirebaseAdmin = () => {
	if (!admin.apps.length) {
		const projectId = process.env.FIREBASE_PROJECT_ID;

		if (!projectId) {
			console.error(
				"❌ Backend: FIREBASE_PROJECT_ID is not defined. Please set it in backend/.env"
			);
			process.exit(1);
		}

		// Initialize Firebase Admin SDK
		initializedAdminApp = admin.initializeApp({
			credential: admin.credential.cert(serviceAccount),
			projectId: projectId,
			storageBucket: `${projectId}.appspot.com`,
		});

		// The Firebase Admin SDK automatically picks up FIREBASE_AUTH_EMULATOR_HOST
		// from process.env if it's set *before* initializeApp is called.
		// We confirmed in backend/index.js that it is loaded before initializeFirebaseAdmin().

		defaultStorageBucket = getStorage().bucket();

		console.log("✅ Backend: Firebase Admin SDK initialized.");
		console.log(
			`Backend: Firebase Storage Bucket initialized: ${projectId}.appspot.com`
		);
	} else {
		initializedAdminApp = admin.app();
		defaultStorageBucket = getStorage().bucket();
		console.log("Backend: Firebase Admin SDK already initialized.");
	}
};

export {
	initializeFirebaseAdmin,
	initializedAdminApp as admin,
	defaultStorageBucket as storage,
};
