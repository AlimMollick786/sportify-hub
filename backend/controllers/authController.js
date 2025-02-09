const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");
const cloudinary = require("../config/cloudinary");

const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, profilePic } = req.body;

    // Check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already in use" });
    }

    let uploadedImageUrl = "";
    if (profilePic) {
      const uploadedResponse = await cloudinary.uploader.upload(profilePic, {
        folder: "sportifyhub/profile_pics",
      });
      uploadedImageUrl = uploadedResponse.secure_url;
    }

    // Create a new user
    const user = await User.create({
      name,
      email,
      password,
      role,
      profilePic: uploadedImageUrl,
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      profilePic: user.profilePic,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { registerUser };
