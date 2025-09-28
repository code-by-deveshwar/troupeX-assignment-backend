import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { getMe, updateMe } from "../controllers/userController.js";

const router = express.Router();

// GET /api/users/me
router.get("/me", protect, getMe);

// PUT /api/users/me
router.put("/me", protect, updateMe);

export default router;
