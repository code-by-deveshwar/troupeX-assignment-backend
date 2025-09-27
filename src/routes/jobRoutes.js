import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { getJobs,getJobById } from "../controllers/jobController.js";
import { applyToJob } from "../controllers/applicationController.js";

const router = express.Router();

// GET /api/jobs  (private, with filters)
router.get("/", protect, getJobs);
router.get("/:id", protect, getJobById);
router.post("/:id/apply", protect, applyToJob);
export default router;
