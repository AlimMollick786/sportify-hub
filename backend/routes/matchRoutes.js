import express from "express";
import { authenticate, isAdminOrOrganizer } from "../middleware/authMiddleware.js";
import Match from "../models/Match.js";

const router = express.Router();

// ✅ Get All Matches
router.get("/", authenticate, async (req, res) => {
  try {
    const matches = await Match.find({});
    res.json({ matches, role: req.user.role });
  } catch (error) {
    res.status(500).json({ message: "Error fetching matches" });
  }
});

// ✅ Update Match Status (Only Admin & Organizer)
router.put("/:id/status", authenticate, isAdminOrOrganizer, async (req, res) => {
  try {
    const match = await Match.findById(req.params.id);
    if (!match) return res.status(404).json({ message: "Match not found" });

    match.status = "Completed";
    await match.save();

    res.json(match);
  } catch (error) {
    res.status(500).json({ message: "Error updating match status" });
  }
});

export default router;
