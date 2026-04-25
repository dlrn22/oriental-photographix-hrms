// backend/scripts/createApplicants.js

import Applicant from "../models/applicant.model.js";
import User from "../models/user.model.js";
import admin from "firebase-admin";
import { createRequire } from "node:module";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const require = createRequire(import.meta.url);
const serviceAccount = require("../config/serviceAccountKey.json");

// Initialize Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  emulatorAuthHost: "localhost:9099", // connect to Auth Emulator
});

const auth = admin.auth();

// MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  }
};

// Applicant accounts to seed (matching frontend form options)
const applicantAccounts = [
  {
    email: "applicant1@example.com",
    password: "123123123",
    displayName: "Applicant One",
    address: "123 Main St, City",
    contactNumber: "09171230001",
    birthdate: "1995-05-12",
    gender: "Male",
    education: "College Graduate",
    positionApplied: "Photographer",
    interviewType: "Face-to-face",
    branch: "Main Branch",
    skills: "Portrait photography, lighting setup",
  },
  {
    email: "applicant2@example.com",
    password: "123123123",
    displayName: "Applicant Two",
    address: "456 Elm St, City",
    contactNumber: "09171230002",
    birthdate: "1998-07-21",
    gender: "Female",
    education: "College Undergraduate",
    positionApplied: "Photo Editor",
    interviewType: "Online",
    branch: "Branch 1",
    skills: "Adobe Photoshop, Lightroom",
  },
  {
    email: "applicant3@example.com",
    password: "123123123",
    displayName: "Applicant Three",
    address: "789 Oak St, City",
    contactNumber: "09171230003",
    birthdate: "1993-03-15",
    gender: "Male",
    education: "High School Graduate",
    positionApplied: "Customer Service",
    interviewType: "Face-to-face",
    branch: "Branch 2",
    skills: "Communication, problem solving",
  },
  {
    email: "applicant4@example.com",
    password: "123123123",
    displayName: "Applicant Four",
    address: "111 Pine St, City",
    contactNumber: "09171230004",
    birthdate: "1996-11-02",
    gender: "Female",
    education: "Master's Degree",
    positionApplied: "Photographer",
    interviewType: "Online",
    branch: "Branch 3",
    skills: "Event photography, editing",
  },
  {
    email: "applicant5@example.com",
    password: "123123123",
    displayName: "Applicant Five",
    address: "222 Maple St, City",
    contactNumber: "09171230005",
    birthdate: "1997-01-18",
    gender: "Male",
    education: "College Graduate",
    positionApplied: "Photo Editor",
    interviewType: "Face-to-face",
    branch: "Branch 4",
    skills: "Creative editing, retouching",
  },
  {
    email: "applicant6@example.com",
    password: "123123123",
    displayName: "Applicant Six",
    address: "333 Cedar St, City",
    contactNumber: "09171230006",
    birthdate: "1994-09-09",
    gender: "Female",
    education: "Doctorate",
    positionApplied: "Customer Service",
    interviewType: "Online",
    branch: "Main Branch",
    skills: "Customer support, multitasking",
  },
  {
    email: "applicant7@example.com",
    password: "123123123",
    displayName: "Applicant Seven",
    address: "444 Birch St, City",
    contactNumber: "09171230007",
    birthdate: "1992-06-25",
    gender: "Male",
    education: "College Undergraduate",
    positionApplied: "Photographer",
    interviewType: "Face-to-face",
    branch: "Branch 1",
    skills: "Wedding photography, videography",
  },
  {
    email: "applicant8@example.com",
    password: "123123123",
    displayName: "Applicant Eight",
    address: "555 Willow St, City",
    contactNumber: "09171230008",
    birthdate: "1999-12-10",
    gender: "Female",
    education: "College Graduate",
    positionApplied: "Photo Editor",
    interviewType: "Online",
    branch: "Branch 2",
    skills: "Color grading, graphic design",
  },
  {
    email: "applicant9@example.com",
    password: "123123123",
    displayName: "Applicant Nine",
    address: "666 Cherry St, City",
    contactNumber: "09171230009",
    birthdate: "1990-04-08",
    gender: "Male",
    education: "High School Graduate",
    positionApplied: "Customer Service",
    interviewType: "Face-to-face",
    branch: "Branch 3",
    skills: "Conflict resolution, teamwork",
  },
  {
    email: "applicant10@example.com",
    password: "123123123",
    displayName: "Applicant Ten",
    address: "777 Spruce St, City",
    contactNumber: "09171230010",
    birthdate: "1991-08-30",
    gender: "Female",
    education: "College Graduate",
    positionApplied: "Photographer",
    interviewType: "Online",
    branch: "Branch 4",
    skills: "Studio photography, editing",
  },
];

// Seeder function
const createApplicants = async () => {
  try {
    await connectDB();

    for (const acc of applicantAccounts) {
      // 1. Create Firebase Auth user
      const userRecord = await auth.createUser({
        email: acc.email,
        password: acc.password,
        displayName: acc.displayName,
        disabled: false,
      });

      // 2. Assign applicant custom claim
      await auth.setCustomUserClaims(userRecord.uid, { role: "applicant" });

      // 3. Create User document in MongoDB
      const userDoc = await User.create({
        firebaseUID: userRecord.uid,
        name: acc.displayName,
        email: acc.email,
        role: "applicant",
      });

      // 4. Create Applicant profile
      await Applicant.create({
        userId: userDoc._id,
        address: acc.address,
        contactNumber: acc.contactNumber,
        birthdate: new Date(acc.birthdate),
        gender: acc.gender,
        education: acc.education,
        positionApplied: acc.positionApplied,
        interviewType: acc.interviewType,
        branch: acc.branch,
        skills: acc.skills,
      });

      console.log(`✅ Applicant created: ${acc.displayName} (${acc.email})`);
    }
  } catch (error) {
    console.error("❌ Error creating applicants:", error);
  } finally {
    mongoose.disconnect();
    process.exit(0);
  }
};

createApplicants();
