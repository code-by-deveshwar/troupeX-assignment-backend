import User from "../models/user.js";

// @desc Get current user
// @route GET /api/users/me
// @access Private
export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    next(err);
  }
};

// @desc Update current user
// @route PUT /api/users/me
// @access Private
export const updateMe = async (req, res, next) => {
  try {
    const updates = (({ name, headline, location, skills, avatarURL }) => ({
      name,
      headline,
      location,
      skills,
      avatarURL,
    }))(req.body);

    const user = await User.findByIdAndUpdate(req.user.id, updates, {
      new: true,
      runValidators: true,
    }).select("-password");

    res.json(user);
  } catch (err) {
    next(err);
  }
};
