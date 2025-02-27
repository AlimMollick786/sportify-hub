import Match from "../models/Match.js";
import Team from "../models/Team.js";

export const getDashboardData = async (req, res) => {
  try {
    const totalMatches = await Match.countDocuments() || 0;
    const totalTeams = await Team.countDocuments() || 0;
    const upcomingMatches = await Match.find({ status: "upcoming" }).countDocuments() || 0;

    res.json({
      totalMatches,
      totalTeams,
      upcomingMatches,
    });
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    res.status(500).json({ message: "Server error" });
  }
};
