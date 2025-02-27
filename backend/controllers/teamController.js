import Team from "../models/Team.js";
import User from "../models/User.js";

/** 
 * ✅ Utility function to populate team details properly 
 */
const populateTeam = async (teamId) => {
  return await Team.findById(teamId)
    .populate({ path: "players", select: "name email", model: User })
    .populate("organizer", "name email")
    .lean();
};

/** 
 * 🏆 Create a New Team (Only for Organizers) 
 */
export const createTeam = async (req, res) => {
  try {
    const { name, sport } = req.body;
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized. Please log in." });
    }

    const existingTeam = await Team.findOne({ name, sport }).lean();
    if (existingTeam) {
      return res.status(400).json({ message: "A team with this name already exists in this sport." });
    }

    const newTeam = new Team({
      name,
      sport,
      players: [req.user.id],
      organizer: req.user.id,
    });

    await newTeam.save();
    const populatedTeam = await populateTeam(newTeam._id);

    console.log("✅ Team Created:", JSON.stringify(populatedTeam, null, 2));
    res.status(201).json({ message: "Team created successfully", team: populatedTeam });
  } catch (error) {
    console.error("🚨 Error creating team:", error);
    res.status(500).json({ message: "Error creating team", error: error.message });
  }
};

/** 
 * 📋 Get All Teams 
 */
export const getTeams = async (req, res) => {
  try {
    const teams = await Team.find()
      .populate({ path: "players", select: "name email", model: User })
      .populate("organizer", "name email")
      .lean();

    console.log("📌 Fetched Teams:", JSON.stringify(teams, null, 2));
    res.json(teams);
  } catch (error) {
    console.error("🚨 Error fetching teams:", error);
    res.status(500).json({ message: "Error fetching teams", error: error.message });
  }
};

/** 
 * 🔍 Get a Single Team by ID 
 */
export const getTeamById = async (req, res) => {
  try {
    const { teamId } = req.params;
    const team = await populateTeam(teamId);

    if (!team) return res.status(404).json({ message: "Team not found" });

    console.log("📌 Fetched Team Details:", JSON.stringify(team, null, 2));
    res.json(team);
  } catch (error) {
    console.error("🚨 Error fetching team details:", error);
    res.status(500).json({ message: "Error fetching team details", error: error.message });
  }
};

/** 
 * ➕ Join a Team 
 */
export const joinTeam = async (req, res) => {
  try {
    const userId = req.user.id;
    const { teamId } = req.params;

    let team = await Team.findById(teamId);
    if (!team) return res.status(404).json({ message: "Team not found" });

    if (team.players.includes(userId)) {
      return res.status(400).json({ message: "You are already a member of this team." });
    }

    team.players.push(userId);
    await team.save();

    const updatedTeam = await populateTeam(teamId);
    console.log("✅ User Joined Team:", JSON.stringify(updatedTeam, null, 2));

    res.json({ message: "Joined team successfully", team: updatedTeam });
  } catch (error) {
    console.error("🚨 Error joining team:", error);
    res.status(500).json({ message: "Error joining team", error: error.message });
  }
};

/** 
 * 🚪 Leave a Team 
 */
export const leaveTeam = async (req, res) => {
  try {
    const userId = req.user.id;
    const { teamId } = req.params;

    let team = await Team.findById(teamId);
    if (!team) return res.status(404).json({ message: "Team not found" });

    if (!team.players.includes(userId)) {
      return res.status(400).json({ message: "You are not a member of this team." });
    }

    team.players = team.players.filter(player => player.toString() !== userId);
    await team.save();

    const updatedTeam = await populateTeam(teamId);
    console.log("✅ User Left Team:", JSON.stringify(updatedTeam, null, 2));

    res.json({ message: "Left team successfully", team: updatedTeam });
  } catch (error) {
    console.error("🚨 Error leaving team:", error);
    res.status(500).json({ message: "Error leaving team", error: error.message });
  }
};

/** 
 * ❌ Delete a Team (Only Organizer Can Delete) 
 */
export const deleteTeam = async (req, res) => {
  try {
    const { teamId } = req.params;
    const userId = req.user.id;

    const team = await Team.findById(teamId);
    if (!team) return res.status(404).json({ message: "Team not found" });

    // 🔥 Only the organizer can delete the team
    if (team.organizer.toString() !== userId) {
      return res.status(403).json({ message: "You are not authorized to delete this team." });
    }

    await team.deleteOne();
    console.log("🗑️ Team Deleted:", teamId);

    res.json({ message: "Team deleted successfully" });
  } catch (error) {
    console.error("🚨 Error deleting team:", error);
    res.status(500).json({ message: "Error deleting team", error: error.message });
  }
};


export default {
  createTeam,
  getTeams,
  getTeamById,
  joinTeam,
  leaveTeam,
  deleteTeam, // ✅ Added delete function
};
