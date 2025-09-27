import Post from "../models/post.js";
import { validationResult } from "express-validator";

// ✅ Create Post
export const createPost = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    console.log("📝 createPost body:", req.body, "user:", req.user);
    const { text, imageUrl = null } = req.body;

    const post = await Post.create({
      authorId: req.user.id,
      text: text.trim(),
      imageUrl,
    });

    res.status(201).json({
      id: post._id,
      authorId: post.authorId,
      text: post.text,
      imageUrl: post.imageUrl,
      createdAt: post.createdAt,
      likeCount: post.likeCount,
      commentCount: post.commentCount,
    });
  } catch (err) {
    next(err);
  }
};

// ✅ Get Posts with Cursor-Based Pagination
export const getPosts = async (req, res, next) => {
  try {
    let { limit = 10, cursor } = req.query;
    limit = parseInt(limit);

    const query = {};
    if (cursor) {
      query._id = { $lt: cursor }; // fetch posts before this ID
    }

    const posts = await Post.find(query)
      .sort({ _id: -1 }) // newest first
      .limit(limit + 1) // fetch one extra to check if next page exists
      .populate("authorId", "name headline avatarURL");

    const hasNextPage = posts.length > limit;
    if (hasNextPage) posts.pop(); // remove extra doc

    const formatted = posts.map((p) => ({
      id: p._id,
      text: p.text,
      imageUrl: p.imageUrl,
      createdAt: p.createdAt,
      likeCount: p.likeCount,
      commentCount: p.commentCount,
      author: {
        id: p.authorId._id,
        name: p.authorId.name,
        headline: p.authorId.headline,
        avatarURL: p.authorId.avatarURL,
      },
    }));

    res.json({
      posts: formatted,
      nextCursor: hasNextPage ? posts[posts.length - 1]._id : null,
    });
  } catch (err) {
    next(err);
  }
};

// ✅ Toggle Like/Unlike
export const toggleLike = async (req, res, next) => {
  try {
    const postId = req.params.id;
    const userId = req.user.id;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const alreadyLiked = post.likes.includes(userId);

    if (alreadyLiked) {
      // Unlike
      post.likes = post.likes.filter((id) => id.toString() !== userId);
      post.likeCount = post.likes.length;
      await post.save();
      return res.json({ message: "Post unliked", likeCount: post.likeCount });
    } else {
      // Like
      post.likes.push(userId);
      post.likeCount = post.likes.length;
      await post.save();
      return res.json({ message: "Post liked", likeCount: post.likeCount });
    }
  } catch (err) {
    next(err);
  }
};
