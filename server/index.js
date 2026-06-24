import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { startAssessment, submitAssessment } from './controllers/assessmentController.js'

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))
app.get('/api/assessment/start', startAssessment)
app.post('/api/assessment/submit', submitAssessment)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`))
