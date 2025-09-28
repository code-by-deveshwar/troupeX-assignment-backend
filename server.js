import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import connectDB from "./db.js";

// Routes
import authRoutes from "./src/routes/authRoutes.js";
import postRoutes from "./src/routes/postRoutes.js";
import jobRoutes from "./src/routes/jobRoutes.js";
import applicationRoutes from "./src/routes/applicationRoutes.js";
import { requestLogger } from "./src/middlewares/loggerMiddleware.js";
import userRoutes from "./src/routes/userRoutes.js";



dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(express.json());
//app.use(cors());
app.use(morgan("dev")); // logs method, url, status
// ✅ Use logger
app.use(requestLogger);

// Custom logger for debugging each API call
app.use((req, res, next) => {
  console.log(`➡️ [${req.method}] ${req.originalUrl} | Body:`, req.body);
  next();
});

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/users", userRoutes);

// Catch-all route (404)
app.use((req, res) => {
  console.log(`❌ Route not found: ${req.originalUrl}`);
  res.status(404).json({ message: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("🔥 Error:", err);
  const status = err.status || 500;
  res.status(status).json({ message: err.message || "Server error" });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
