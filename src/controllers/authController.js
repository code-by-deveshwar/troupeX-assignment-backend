// controllers/authController.js
import bcrypt from "bcryptjs";
import User from "../models/user.js";
import Token from "../models/Token.js";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt.js";

// Mock OTP
const MOCK_OTP = "123456";

// @desc Request OTP
export const login = async (req, res) => {
  const { identifier } = req.body;
  if (!identifier) return res.status(400).json({ message: "Identifier required" });

  // Create user if doesn't exist
  let user = await User.findOne({ identifier });
  if (!user) {
    user = await User.create({ identifier });
  }

  // Send OTP (mock)
  console.log(`📩 Mock OTP sent to ${identifier}: ${MOCK_OTP}`);

  res.json({ message: "OTP sent (mocked)", identifier });
};

// @desc Verify OTP + issue tokens
export const verify = async (req, res) => {
  const { identifier, otp } = req.body;
  if (otp !== MOCK_OTP) return res.status(401).json({ message: "Invalid OTP" });

  const user = await User.findOne({ identifier });
  if (!user) return res.status(404).json({ message: "User not found" });

  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  // Store hashed refresh token
  const hashed = await bcrypt.hash(refreshToken, 10);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
  await Token.create({ userId: user._id, token: hashed, expiresAt });

  res.json({
    user: {
      id: user._id,
      identifier: user.identifier,
      name: user.name,
      headline: user.headline,
      skills: user.skills,
      location: user.location,
      avatarURL: user.avatarURL,
    },
    accessToken,
    refreshToken,
  });
};

// @desc Refresh access token
export const refresh = async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(400).json({ message: "Refresh token required" });

  const decoded = verifyRefreshToken(refreshToken);
  if (!decoded) return res.status(401).json({ message: "Invalid refresh token" });

  // check in DB
  const tokens = await Token.find({ userId: decoded.id });
  let valid = false;
  for (const t of tokens) {
    const match = await bcrypt.compare(refreshToken, t.token);
    if (match) {
      valid = true;
      break;
    }
  }
  if (!valid) return res.status(401).json({ message: "Token not recognized" });

  const newAccessToken = generateAccessToken(decoded.id);
  res.json({ accessToken: newAccessToken });
};

// @desc Logout
export const logout = async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(400).json({ message: "Refresh token required" });

  const decoded = verifyRefreshToken(refreshToken);
  if (decoded) {
    // delete from DB
    await Token.deleteMany({ userId: decoded.id });
  }

  res.json({ message: "Logged out successfully" });
};
