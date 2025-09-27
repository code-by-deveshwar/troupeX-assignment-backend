import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { getMyApplications } from "../controllers/applicationController.js";

const router = express.Router();

// GET /api/applications/me
router.get("/me", protect, getMyApplications);

export default router;
