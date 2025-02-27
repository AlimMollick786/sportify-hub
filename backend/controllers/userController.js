import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, sport, profilePic } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    const user = await User.create({ name, email, password, role, sport, profilePic });

    generateToken(res, user._id);

    res.status(201).json({ _id: user._id, name: user.name, email: user.email, role: user.role, sport: user.sport, profilePic: user.profilePic });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    generateToken(res, user._id);

    res.json({ _id: user._id, name: user.name, email: user.email, role: user.role, sport: user.sport, profilePic: user.profilePic });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ _id: user._id, name: user.name, email: user.email, role: user.role, sport: user.sport, profilePic: user.profilePic });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
