import express from "express";
import { body } from "express-validator";
import { protect } from "../middlewares/authMiddleware.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import { createPost, getPosts, toggleLike } from "../controllers/postController.js";
import { addComment, getComments } from "../controllers/commentController.js";

const router = express.Router();

// ✅ Create a post
router.post(
  "/",
  protect,
  [
    body("text")
      .notEmpty()
      .withMessage("Text is required")
      .isLength({ max: 1000 })
      .withMessage("Text must be at most 1000 characters"),
  ],
  validateRequest,
  createPost
);

// ✅ Get posts (cursor-based pagination)
router.get("/", protect, getPosts);

// ✅ Like / Unlike a post
router.post("/:id/like", protect, toggleLike);

// ✅ Add a comment
router.post(
  "/:id/comments",
  protect,
  [
    body("text")
      .notEmpty()
      .withMessage("Comment text is required")
      .isLength({ max: 500 })
      .withMessage("Comment must be at most 500 characters"),
  ],
  validateRequest,
  addComment
);

// ✅ Get comments
router.get("/:id/comments", protect, getComments);

export default router;
