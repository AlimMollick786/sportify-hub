const registerUser = async (req, res) => {
  try {
    console.log("Received Data:", req.body);

    const { name, email, password, role, sport, profilePic } = req.body;
    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }
    if ((role === "Player" || role === "Organizer") && !sport) {
      return res.status(400).json({ message: "Sport selection is required for Players and Organizers" });
    }

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Server Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Ensure `registerUser` is exported properly
module.exports = { registerUser };
