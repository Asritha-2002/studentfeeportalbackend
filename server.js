// backend/server.js
import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import userRoutes from './Routes/userRoutes.js'
import axios from 'axios'
import { notFound, errorHandler } from './middleware/errorMiddleware.js';
import cors from 'cors'

dotenv.config()

// Connect to MongoDB
connectDB()

const app = express()

// Middleware to parse JSON
app.use(express.json())
app.use(
  cors({
    origin: "https://boisterous-sorbet-3248fe.netlify.app", // your frontend domain
    credentials: true,
  })
);
// Routes
app.use('/api/user', userRoutes);

// Error Handling Middleware
app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
