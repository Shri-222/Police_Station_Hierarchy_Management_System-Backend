import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import unitRoutes from './routes/unitRoutes.js';

import 'dotenv/config';
const app = express();

// Middleware
app.use(express.json());
app.use(cors()); // Enable CORS for all routes

// Database Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("Police Hierarchy DB Connected"))
  .catch(err => console.error("DB Connection Error:", err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/data', unitRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);

  if (res.headersSent) {
    return next(err);
  }
  return res.status(500).json({ 
    message: "Internal Server Error", 
    error: err.message 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});