import express from 'express';
import { startAssessment, submitAssessment, getResult } from '../controllers/assessmentController.js';

const router = express.Router();

router.get('/start', startAssessment);
router.post('/submit', submitAssessment);
router.get('/result/:id', getResult);

export default router;
