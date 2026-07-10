import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import projectsRouter from './routes/projects.js';
import statsRouter from './routes/stats.js';
import contactRouter from './routes/contact.js';
import authRouter from './routes/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes Setup
app.use('/api/projects', projectsRouter);
app.use('/api/stats', statsRouter);
app.use('/api/contact', contactRouter);
app.use('/api/auth', authRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'API server is running.' });
});

// Start Express Server immediately on 0.0.0.0 interface
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API Server is listening on port ${PORT}`);
  
  // Connect to MongoDB database in the background
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio';
  console.log('Connecting to database in the background...');
  
  mongoose.connect(mongoUri)
    .then(() => {
      console.log('Successfully connected to MongoDB.');
    })
    .catch((err) => {
      console.error('MongoDB database connection error:', err);
    });
});
