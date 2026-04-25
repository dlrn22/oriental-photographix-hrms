// backend/scripts/createAdmin.js

import 'dotenv/config';

import User from '../models/user.model.js';
import admin from 'firebase-admin';
import { cert } from 'firebase-admin/app';
import { createRequire } from 'node:module'; // 👈 for JSON import in ESM
import mongoose from 'mongoose';

const require = createRequire(import.meta.url);
const serviceAccount = require('../config/serviceAccountKey.json'); // 👈 compatible JSON import

// ✅ Initialize Firebase Admin SDK
admin.initializeApp({
  credential: cert(serviceAccount),
  projectId: 'oriental-photo-hrms',
});

// ✅ Connect to MongoDB
const MONGO_URI = process.env.MONGO_URI;

async function createAdmin() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ MongoDB connected');

    const email = 'admin@example.com';
    const password = '123123123';
    const name = 'Admin Test';

    // ✅ Create user in Firebase Auth
    const userRecord = await admin.auth().createUser({
      email,
      password,
      displayName: name,
    });

    // ✅ Save to MongoDB users collection
    const user = await User.create({
      firebaseUID: userRecord.uid,
      name,
      email,
      role: 'admin',
    });

    console.log('✅ Admin account created:', user);
    process.exit(0);
  } catch (err) {
    console.error('❌ Failed to create admin:', err);
    process.exit(1);
  }
}

createAdmin();
