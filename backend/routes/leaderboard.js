const express = require("express");
const router = express.Router();
const User = require("../models/User");

// ✅ Fetch Top Players from Leaderboard
router.get("/", async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const leaderboard = await User.find().sort({ ranking: 1 }).limit(limit).select("name sport ranking");
    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ message: "Error fetching leaderboard data" });
  }
});

module.exports = router;
