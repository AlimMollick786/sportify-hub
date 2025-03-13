import mongoose from "mongoose";
import Match from "../models/Match.js";
import Team from "../models/Team.js";
import User from "../models/User.js";

/** ✅ Utility function to populate a single match's details (including team players) */
const populateMatch = async (matchId) => {
  try {
    return await Match.findById(matchId)
      .populate({
        path: "teamA",
        select: "name sport players",
        model: Team,
        populate: {
          path: "players",
          select: "name email role", // Adjust fields as needed
          model: User,
        },
      })
      .populate({
        path: "teamB",
        select: "name sport players",
        model: Team,
        populate: {
          path: "players",
          select: "name email role",
          model: User,
        },
      })
      .populate({ path: "createdBy", select: "name email", model: User })
      .populate({ path: "participants", select: "name email", model: User })
      .select("-__v")
      .lean();
  } catch (error) {
    console.error("🚨 Error populating match details:", error);
    return null;
  }
};

/** 📋 Get All Matches */
export const getAllMatches = async (req, res) => {
  try {
    // 🔹 Populate teams (including players) for each match
    const matches = await Match.find()
      .populate({
        path: "teamA",
        select: "name sport players",
        model: Team,
        populate: {
          path: "players",
          select: "name email role",
          model: User,
        },
      })
      .populate({
        path: "teamB",
        select: "name sport players",
        model: Team,
        populate: {
          path: "players",
          select: "name email role",
          model: User,
        },
      })
      .populate("createdBy", "name email")
      .select("-__v")
      .lean();

    console.log("📌 Fetched Matches:", JSON.stringify(matches, null, 2));
    res.json({ success: true, matches });
  } catch (error) {
    console.error("🚨 Error fetching matches:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching matches",
      error: error.message,
    });
  }
};

/** 🔍 Get a Single Match by ID */
export const getMatchById = async (req, res) => {
  try {
    const { id: matchId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(matchId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid match ID" });
    }

    const match = await populateMatch(matchId);
    if (!match)
      return res
        .status(404)
        .json({ success: false, message: "Match not found" });

    console.log("📌 Fetched Match Details:", JSON.stringify(match, null, 2));
    res.json({ success: true, match });
  } catch (error) {
    console.error("🚨 Error fetching match details:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching match details",
      error: error.message,
    });
  }
};

/** 🏆 Create a New Match */
export const createMatch = async (req, res) => {
  try {
    if (!req.user) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized. Please log in." });
    }

    const { teamA, teamB, date, location } = req.body;

    if (!teamA || !teamB || !date || !location) {
      return res.status(400).json({
        success: false,
        message: "Two teams, date, and location are required.",
      });
    }
    if (teamA === teamB) {
      return res.status(400).json({
        success: false,
        message: "A team cannot play against itself.",
      });
    }

    // Validate if both teams exist
    const existingTeams = await Team.find({ _id: { $in: [teamA, teamB] } });
    if (existingTeams.length !== 2) {
      return res.status(400).json({
        success: false,
        message: "One or both teams do not exist",
      });
    }

    const newMatch = new Match({
      teamA,
      teamB,
      date,
      location,
      status: "Upcoming",
      createdBy: req.user.id,
    });

    await newMatch.save();
    const populatedMatch = await populateMatch(newMatch._id);
    console.log("✅ Match Created:", JSON.stringify(populatedMatch, null, 2));

    if (req.io) req.io.emit("matchCreated", populatedMatch);
    res.status(201).json({
      success: true,
      message: "Match created successfully",
      match: populatedMatch,
    });
  } catch (error) {
    console.error("🚨 Error creating match:", error);
    res.status(500).json({
      success: false,
      message: "Error creating match",
      error: error.message,
    });
  }
};

/** 🔄 Update Match (status, result, etc.) */
export const updateMatch = async (req, res) => {
  try {
    if (!req.user) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized. Please log in." });
    }

    const { id: matchId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(matchId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid match ID" });
    }

    const match = await Match.findById(matchId);
    if (!match)
      return res.status(404).json({ success: false, message: "Match not found" });

    // Only Admin or match creator can update
    if (req.user.role !== "Admin" && match.createdBy?.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this match",
      });
    }

    // Merge fields from req.body into match document
    // e.g. status, result, location, date, etc.
    Object.assign(match, req.body);

    await match.save();
    const updatedMatch = await populateMatch(matchId);

    console.log("✅ Match Updated:", JSON.stringify(updatedMatch, null, 2));
    if (req.io) req.io.emit("matchUpdate", updatedMatch);

    res.json({ success: true, match: updatedMatch });
  } catch (error) {
    console.error("🚨 Error updating match:", error);
    res.status(500).json({
      success: false,
      message: "Error updating match",
      error: error.message,
    });
  }
};

/** 🤝 Join Match (Player registration) */
export const joinMatch = async (req, res) => {
  try {
    if (!req.user) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized. Please log in." });
    }

    const { matchId } = req.params;
    const userId = req.user.id;

    if (!mongoose.Types.ObjectId.isValid(matchId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid match ID" });
    }

    const match = await Match.findById(matchId);
    if (!match)
      return res
        .status(404)
        .json({ success: false, message: "Match not found" });

    if (match.participants.includes(userId)) {
      return res.status(400).json({
        success: false,
        message: "You have already joined this match",
      });
    }

    match.participants.push(userId);
    await match.save();

    const updatedMatch = await populateMatch(matchId);
    console.log("✅ User Joined Match:", JSON.stringify(updatedMatch, null, 2));
    if (req.io) req.io.emit("matchUpdate", updatedMatch);

    res.json({
      success: true,
      message: "Joined match successfully",
      match: updatedMatch,
    });
  } catch (error) {
    console.error("🚨 Error joining match:", error);
    res.status(500).json({
      success: false,
      message: "Error joining match",
      error: error.message,
    });
  }
};

/** ❌ Delete Match (Admin only) */
export const deleteMatch = async (req, res) => {
  try {
    if (!req.user) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized. Please log in." });
    }

    const { id: matchId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(matchId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid match ID" });
    }

    const match = await Match.findById(matchId);
    if (!match)
      return res.status(404).json({ success: false, message: "Match not found" });

    // Only Admin can delete
    if (req.user.role !== "Admin") {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this match",
      });
    }

    await match.deleteOne();
    console.log("🗑️ Match Deleted:", matchId);
    if (req.io) req.io.emit("matchDeleted", { matchId });

    res.json({ success: true, message: "Match deleted successfully" });
  } catch (error) {
    console.error("🚨 Error deleting match:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting match",
      error: error.message,
    });
  }
};
