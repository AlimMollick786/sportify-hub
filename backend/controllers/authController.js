const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");
const cloudinary = require("../config/cloudinary");

const registerUser = async (req, res) => {
  try {
    console.log("Received Data:", req.body);

    const { name, email, password, role, sport, profilePic } = req.body;

    // Validate required fields
    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    // Validate sport selection for Players and Organizers
    if ((role === "Player" || role === "Organizer") && !sport) {
      return res.status(400).json({ message: "Sport selection is required for Players and Organizers" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already in use" });
    }

    // Hash the password before storing
    const hashedPassword = await bcrypt.hash(password, 10);

    // Upload profile picture to Cloudinary (if provided)
    let uploadedImageUrl = "";
    if (profilePic) {
      try {
        const uploadedResponse = await cloudinary.uploader.upload(profilePic, { folder: "sportifyhub/profile_pics" });
        uploadedImageUrl = uploadedResponse.secure_url;
      } catch (uploadError) {
        console.error("Cloudinary Upload Error:", uploadError);
        return res.status(500).json({ message: "Image upload failed", error: uploadError.message });
      }
    }

    // Create user in MongoDB
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      sport: role === "Player" || role === "Organizer" ? sport : "", // Store sport only if applicable
      profilePic: uploadedImageUrl,
    });

    // Send success response with token
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      sport: user.sport,
      profilePic: user.profilePic,
      token: generateToken(user._id),
      message: "User registered successfully",
    });
  } catch (error) {
    console.error("Server Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ New login function
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ Ensure email and password are provided
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // ✅ Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // ✅ Validate password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // ✅ Generate JWT token
    const token = generateToken(user._id);

    // ✅ Send token in an HTTP-only cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", 
      sameSite: "Strict",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    // ✅ Return user data (excluding password)
    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      sport: user.sport,
      profilePic: user.profilePic,
      token,
      message: "Login successful",
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("name email profilePic"); // ✅ Ensure profilePic is selected
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      name: user.name,
      email: user.email,
      profilePic: user.profilePic || "", // ✅ Ensure an empty string is returned if profilePic is missing
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


module.exports = { registerUser, loginUser, getUserProfile };


