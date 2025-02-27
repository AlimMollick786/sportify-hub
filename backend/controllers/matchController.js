import Match from "../models/Match.js";
import Team from "../models/Team.js";

// Helper function for sending error responses
const sendErrorResponse = (res, status, message) => {
  console.error(`Error [${status}]: ${message}`); // Log error details
  return res.status(status).json({ message });
};

// ✅ Get all matches
export const getAllMatches = async (req, res) => {
  try {
    console.log("Fetching all matches...");
    const matches = await Match.find()
      .populate("teamA teamB createdBy", "name")
      .exec();
    console.log(`Fetched ${matches.length} matches.`);
    res.json(matches);
  } catch (error) {
    sendErrorResponse(res, 500, "Error fetching matches");
  }
};

// ✅ Get match by ID
export const getMatchById = async (req, res) => {
  try {
    console.log(`Fetching match by ID: ${req.params.id}`);
    const match = await Match.findById(req.params.id)
      .populate("teamA teamB createdBy", "name")
      .exec();

    if (!match) {
      return sendErrorResponse(res, 404, "Match not found");
    }

    console.log(`Match found: ${match._id}`);
    res.json(match);
  } catch (error) {
    sendErrorResponse(res, 500, "Error fetching match");
  }
};

// ✅ Create a match (Organizer/Admin)
export const createMatch = async (req, res) => {
  try {
    console.log("Creating a match...");

    const { teamA, teamB, date, location } = req.body;

    // Validate input fields
    if (!teamA || !teamB || !date || !location) {
      return sendErrorResponse(res, 400, "All fields are required");
    }

    if (teamA === teamB) {
      return sendErrorResponse(res, 400, "A team cannot play against itself");
    }

    console.log(`Team A: ${teamA}, Team B: ${teamB}, Date: ${date}, Location: ${location}`);

    // Verify if both teams exist
    const [team1, team2] = await Promise.all([
      Team.findById(teamA),
      Team.findById(teamB),
    ]);

    if (!team1 || !team2) {
      return sendErrorResponse(res, 400, "One or both teams do not exist");
    }

    console.log("Both teams found. Proceeding with match creation...");

    // Create the match
    const match = new Match({
      teamA,
      teamB,
      date,
      location,
      createdBy: req.user._id,
    });

    await match.save();
    console.log(`Match created successfully with ID: ${match._id}`);
    res.status(201).json(match);
  } catch (error) {
    sendErrorResponse(res, 500, "Error creating match");
  }
};

// ✅ Update match (Organizer/Admin)
export const updateMatch = async (req, res) => {
  try {
    console.log(`Updating match ID: ${req.params.id}`);

    const match = await Match.findById(req.params.id);
    if (!match) return sendErrorResponse(res, 404, "Match not found");

    // Check if the user is authorized to update the match
    if (req.user.role !== "Admin" && match.createdBy.toString() !== req.user._id.toString()) {
      return sendErrorResponse(res, 403, "Not authorized");
    }

    console.log("User authorized. Proceeding with update.");

    // Check and update teams if they are provided
    if (req.body.teamA) {
      console.log(`Updating Team A to: ${req.body.teamA}`);
      const teamA = await Team.findById(req.body.teamA);
      if (!teamA) return sendErrorResponse(res, 400, "Team A does not exist");
      match.teamA = req.body.teamA;
    }

    if (req.body.teamB) {
      console.log(`Updating Team B to: ${req.body.teamB}`);
      const teamB = await Team.findById(req.body.teamB);
      if (!teamB) return sendErrorResponse(res, 400, "Team B does not exist");
      match.teamB = req.body.teamB;
    }

    // Update match details
    match.date = req.body.date || match.date;
    match.location = req.body.location || match.location;
    match.status = req.body.status || match.status;
    match.score = req.body.score || match.score;

    await match.save();
    console.log(`Match updated: ${match._id}`);
    res.json(match);
  } catch (error) {
    sendErrorResponse(res, 500, "Error updating match");
  }
};

// ✅ Delete match (Admin only)
export const deleteMatch = async (req, res) => {
  try {
    console.log(`Deleting match ID: ${req.params.id}`);

    const match = await Match.findById(req.params.id);
    if (!match) return sendErrorResponse(res, 404, "Match not found");

    // Check if the user is an admin
    if (req.user.role !== "Admin") {
      return sendErrorResponse(res, 403, "Not authorized");
    }

    console.log(`Match found. Deleting match ID: ${match._id}`);
    await match.deleteOne();
    res.json({ success: true, message: "Match deleted" });
  } catch (error) {
    sendErrorResponse(res, 500, "Error deleting match");
  }
};
