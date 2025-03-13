import express from "express";
import { protect, adminOnly, authorizeRoles } from "../middleware/authMiddleware.js";
import {
  getAllMatches,
  getMatchById,
  createMatch,
  updateMatch,
  deleteMatch,
  joinMatch,
} from "../controllers/matchController.js";
import Match from "../models/Match.js"; 

const router = express.Router();

/** 🔒 Middleware: Only Admin or Match Creator can modify a match */
const matchOwnerOrAdmin = async (req, res, next) => {
  try {
    const match = await Match.findById(req.params.id);
    if (!match) {
      return res.status(404).json({ success: false, message: "Match not found" });
    }
    const isAdmin = req.user.role === "Admin";
    const isOwner = match.createdBy.equals(req.user._id);

    if (!isAdmin && !isOwner) {
      return res.status(403).json({ success: false, message: "Not authorized to update this match" });
    }
    next();
  } catch (error) {
    console.error("🚨 Authorization Error:", error);
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

/** 📋 Get all matches - Public route */
router.get("/", getAllMatches);

/** 🔍 Get a single match by ID - Public route */
router.get("/:id", getMatchById);

/** 🏆 Create a match - Only Admins and Organizers */
router.post("/", protect, authorizeRoles("Admin", "Organizer"), createMatch);

/** 🔄 Update a match - Only Admin or match creator can update */
router.put("/:id", protect, matchOwnerOrAdmin, updateMatch);

/** ❌ Delete a match - Only Admins */
router.delete("/:id", protect, adminOnly, deleteMatch);

/** ➕ Player joins a match - Protected route */
// Use :matchId so that the joinMatch controller can extract req.params.matchId
router.post("/:matchId/join", protect, joinMatch);

export default router;
