const express = require("express");
const Match = require("../models/Match");

const router = express.Router();

// GET all matches
router.get("/", async (req, res) => {
  try {
    const matches = await Match.find();
    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST a new match
router.post("/", async (req, res) => {
  try {
    const match = new Match(req.body);
    await match.save();
    res.status(201).json(match);
  } catch (error) {
    res.status(400).json({ message: "Error creating match" });
  }
});

// PUT (update) a match
router.put("/:id", async (req, res) => {
  try {
    const match = await Match.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(match);
  } catch (error) {
    res.status(400).json({ message: "Error updating match" });
  }
});

// DELETE a match
router.delete("/:id", async (req, res) => {
  try {
    await Match.findByIdAndDelete(req.params.id);
    res.json({ message: "Match deleted" });
  } catch (error) {
    res.status(400).json({ message: "Error deleting match" });
  }
});

module.exports = router;
