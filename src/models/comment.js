import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true, index: true },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    text: { type: String, required: true, trim: true, maxlength: 500 }
  },
  { timestamps: true } // adds createdAt, updatedAt
);

const Comment = mongoose.model("Comment", commentSchema);
export default Comment;
