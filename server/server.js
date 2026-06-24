import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { startAssessment, submitAssessment, getResult } from './controllers/assessmentController.js';

dotenv.config();

const app = express();
const PORT = 5000;

// ─── Middleware ────────────────────────────────────────────────────────────────
// CORS: allow all origins (Vite proxy handles this in dev; keep for completeness)
app.use(cors());
// Body parser must be registered before any routes
app.use(express.json());

// ─── API Routes ────────────────────────────────────────────────────────────────
app.get('/api/assessment/start', startAssessment);
app.post('/api/assessment/submit', submitAssessment);
app.get('/api/assessment/result/:id', getResult);

// ─── 404 Catch-All (must be AFTER all valid routes) ───────────────────────────
app.use((req, res, next) => {
  console.log(`404 ERROR: Unmatched route hit -> ${req.method} ${req.originalUrl}`);
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err.stack);
  res.status(500).json({ message: 'Internal server error' });
});

// ─── Database + Server Boot ───────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/psych-assessment')
  .then(() => {
    console.log('✅  MongoDB connected successfully');
    app.listen(PORT, '127.0.0.1', () => {
      console.log(`🚀  Server running on http://127.0.0.1:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌  MongoDB connection error:', err.message);
    process.exit(1);
  });
