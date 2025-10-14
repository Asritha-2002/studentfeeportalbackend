// backend/server.js
import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import userRoutes from './Routes/userRoutes.js';
import cors from 'cors';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

dotenv.config();
connectDB(); // Connect to MongoDB

const app = express();
app.use(express.json());

// CORS
app.use(
  cors({
    origin: [
      "http://localhost:5173", // local frontend
      "https://gilded-queijadas-22deea.netlify.app" // deployed frontend
    ],
    credentials: true,
  })
);

// Routes
app.use('/api/user', userRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
