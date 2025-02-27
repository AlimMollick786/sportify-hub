import Match from "../models/Match.js";

export const getMatches = async (req, res) => {
  try {
    const matches = await Match.find();
    res.json({ matches, role: req.user.role });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch matches" });
  }
};

export const createMatch = async (req, res) => {
  try {
    const { teamA, teamB, date, sport } = req.body;
    const match = new Match({ teamA, teamB, date, sport, status: "Scheduled" });
    await match.save();
    res.status(201).json(match);
  } catch (error) {
    res.status(500).json({ message: "Failed to create match" });
  }
};

export const updateMatchStatus = async (req, res) => {
  try {
    const match = await Match.findById(req.params.id);
    if (!match) return res.status(404).json({ message: "Match not found" });

    match.status = req.body.status;
    await match.save();
    res.json(match);
  } catch (error) {
    res.status(500).json({ message: "Failed to update match status" });
  }
};
