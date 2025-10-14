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
    origin: "https://elegant-pudding-bd0811.netlify.app/",
     methods: ["GET", "POST", "PUT", "DELETE"], // deployed frontend only
    credentials: true,
  }),
  
    

);

// console.log(process.env.JWT_SECRET)
// Routes
app.use('/api/user', userRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
