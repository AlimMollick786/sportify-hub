import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import cloudinary from "../config/cloudinary.js";

// Register User
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, sport, profilePic } = req.body;
    let profilePicUrl = profilePic;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    // If profilePic is a Base64 image, upload it to Cloudinary
    if (profilePic && profilePic.startsWith("data:image")) {
      const uploadedResponse = await cloudinary.uploader.upload(profilePic, { folder: "sportify_profiles" });
      profilePicUrl = uploadedResponse.secure_url;
    }

    const user = await User.create({
      name,
      email,
      password,
      role,
      sport: role === "Player" ? sport : "", // Only players have a sport
      profilePic: profilePicUrl,
    });

    generateToken(res, user._id);

    res.status(201).json({ 
      _id: user._id, 
      name: user.name, 
      email: user.email, 
      role: user.role, 
      sport: user.sport, 
      profilePic: user.profilePic 
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Login User
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    generateToken(res, user._id);

    res.json({ 
      _id: user._id, 
      name: user.name, 
      email: user.email, 
      role: user.role, 
      sport: user.sport, 
      profilePic: user.profilePic,
      token: res.getHeader("Set-Cookie") ? "Token set in cookie" : "No token in cookie" // Debug info
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Logout User
export const logoutUser = (req, res) => {
  res.cookie("jwt", "", { httpOnly: true, expires: new Date(0) });
  res.json({ message: "Logged out successfully" });
};
