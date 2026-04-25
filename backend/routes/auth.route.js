// backend/routes/auth.route.js

import express from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import { firebaseSignup, firebaseLogin, getUserProfile } from '../controllers/auth.controller.js'; // This import is correct

const router = express.Router();

router.post('/firebase-signup', firebaseSignup);
router.post('/firebase-login', firebaseLogin); 
router.get('/profile', requireAuth, getUserProfile); 

export default router;
