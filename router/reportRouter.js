import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import {
    uploadReport,
    getMyReports,
    getReport,
    downloadReport,
    deleteReport
} from '../controller/reportController.js';

const router = express.Router();

router.post('/upload', authMiddleware, uploadReport);
router.get('/my-reports', authMiddleware, getMyReports);
router.get('/download/:id', authMiddleware, downloadReport);
router.get('/:id', authMiddleware, getReport);
router.delete('/:id', authMiddleware, deleteReport);

export default router;