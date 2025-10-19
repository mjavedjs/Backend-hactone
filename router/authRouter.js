import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { 
    register, 
    login, 
    logout, 
    getMyProfile,
    updateProfile 
} from '../controller/authController.js'

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/logout', logout);
router.get('/me', authMiddleware, getMyProfile);
router.put('/profile', authMiddleware, updateProfile);

export default router;