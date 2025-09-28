import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // Can be email or phone (unique identifier for login)
    identifier: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
      lowercase: true,
    },

    // Display name
    name: {
      type: String,
      default: "",
      trim: true,
      maxlength: 100,
    },

    // Profile headline (like LinkedIn bio)
    headline: {
      type: String,
      default: "",
      maxlength: 200,
      trim: true,
    },

    // Skills array
    skills: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => Array.isArray(arr),
        message: "Skills must be an array of strings",
      },
    },

    // Location string
    location: {
      type: String,
      default: "",
      maxlength: 100,
      trim: true,
    },

    // Profile picture
    avatarURL: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

// Optional: normalize skills (trim strings)
userSchema.pre("save", function (next) {
  if (Array.isArray(this.skills)) {
    this.skills = this.skills.map((s) => s.trim()).filter(Boolean);
  }
  next();
});

const User = mongoose.model("User", userSchema);
export default User;
