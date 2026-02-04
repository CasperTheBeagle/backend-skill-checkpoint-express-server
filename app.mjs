import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import pool from './database/connection.mjs';

// Import routes
import questionRoutes from './routes/questions.mjs';
import answerRoutes from './routes/answers.mjs';
import errorHandler from './middleware/errorHandler.mjs';

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/questions', questionRoutes);
app.use('/api', answerRoutes); // Nested routes

// Test endpoint
app.get('/api/test', (req, res) => {
  return res.json('Server API is working 🚀');
});

// Error handling middleware
app.use(errorHandler);

// Start server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('Shutting down gracefully...');
  await pool.end();
  process.exit(0);
});
