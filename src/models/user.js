// models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    identifier: {
      type: String,
      required: true,
      unique: true, // email or phone
      index: true,
    },
    name: { type: String, default: "" },
    headline: { type: String, default: "" },
    skills: { type: [String], default: [] },
    location: { type: String, default: "" },
    avatarURL: { type: String, default: "" },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
