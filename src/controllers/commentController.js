import Comment from "../models/comment.js";
import Post from "../models/post.js";

// @desc    Add a comment to a post
// @route   POST /api/posts/:id/comments
// @access  Private
export const addComment = async (req, res, next) => {
  try {
    const postId = req.params.id;
    const userId = req.user.id;
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ message: "Comment text is required" });
    }

    // Check if post exists
    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    // Create comment
    const comment = await Comment.create({
      postId,
      authorId: userId,
      text: text.trim(),
    });

    // Update commentCount in Post
    post.commentCount += 1;
    await post.save();

    res.status(201).json({
      id: comment._id,
      postId: comment.postId,
      authorId: comment.authorId,
      text: comment.text,
      createdAt: comment.createdAt,
    });
  } catch (err) {
    next(err);
  }
};

export const getComments = async (req, res, next) => {
  try {
    const postId = req.params.id;

    const comments = await Comment.find({ postId })
      .sort({ createdAt: -1 }) // newest first
      .populate("authorId", "name headline avatarURL");

    const formatted = comments.map((c) => ({
      id: c._id,
      text: c.text,
      createdAt: c.createdAt,
      author: {
        id: c.authorId._id,
        name: c.authorId.name,
        headline: c.authorId.headline,
        avatarURL: c.authorId.avatarURL,
      },
    }));

    res.json({ count: formatted.length, comments: formatted });
  } catch (err) {
    next(err);
  }
};