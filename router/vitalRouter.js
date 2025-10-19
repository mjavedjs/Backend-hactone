import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import {
    addVital,
    getMyVitals,
    getVital,
    updateVital,
    deleteVital,
    getTimeline
} from '../controller/vitalController.js';

const router = express.Router();

router.post('/add', authMiddleware, addVital);
router.get('/my-vitals', authMiddleware, getMyVitals);
router.get('/timeline', authMiddleware, getTimeline);
router.get('/:id', authMiddleware, getVital);
router.put('/:id', authMiddleware, updateVital);
router.delete('/:id', authMiddleware, deleteVital);

export default router;