import express from "express";
import mongoose from "mongoose";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";
import { 
    getTeams, 
    getTeamById, 
    createTeam, 
    joinTeam, 
    leaveTeam, 
    deleteTeam,
    assignCaptainAndViceCaptain // ✅ Import assign captain & vice-captain function
} from "../controllers/teamController.js";

const router = express.Router();

/** 
 * 🏆 Create a Team (Only for Organizers)
 * URL: POST /api/teams 
 */
router.post("/", protect, authorizeRoles("Organizer"), createTeam);

/** 
 * 📋 Get All Teams (With Populated Players)
 * URL: GET /api/teams 
 */
router.get("/", protect, getTeams);

/** 
 * 🔍 Get a Single Team by ID (With Populated Players)
 * URL: GET /api/teams/:teamId 
 */
router.get("/:teamId", protect, async (req, res, next) => {
    const { teamId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(teamId)) {
        console.log("❌ Invalid Team ID:", teamId);
        return res.status(400).json({ message: "Invalid team ID format" });
    }

    console.log("🔍 Fetching Team with ID:", teamId);
    return getTeamById(req, res, next);
});

/** 
 * ➕ Join a Team
 * URL: PATCH /api/teams/:teamId/join 
 */
router.patch("/:teamId/join", protect, async (req, res, next) => {
    const { teamId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(teamId)) {
        console.log("❌ Invalid Team ID:", teamId);
        return res.status(400).json({ message: "Invalid team ID format" });
    }

    console.log("🚀 Joining Team:", teamId);
    return joinTeam(req, res, next);
});

/** 
 * 🚪 Leave a Team
 * URL: PATCH /api/teams/:teamId/leave 
 */
router.patch("/:teamId/leave", protect, async (req, res, next) => {
    const { teamId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(teamId)) {
        console.log("❌ Invalid Team ID:", teamId);
        return res.status(400).json({ message: "Invalid team ID format" });
    }

    console.log("🚪 Leaving Team:", teamId);
    return leaveTeam(req, res, next);
});

/** 
 * ❌ Delete a Team (Only for Organizer)
 * URL: DELETE /api/teams/:teamId 
 */
router.delete("/:teamId", protect, authorizeRoles("Organizer"), async (req, res, next) => {
    const { teamId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(teamId)) {
        console.log("❌ Invalid Team ID:", teamId);
        return res.status(400).json({ message: "Invalid team ID format" });
    }

    console.log("🗑️ Deleting Team with ID:", teamId);
    return deleteTeam(req, res, next);
});

/** 
 * ⭐ Assign Captain and Vice-Captain (Only for Organizers)
 * URL: POST /api/teams/assign-captains 
 */
router.post("/assign-captains", protect, authorizeRoles("Organizer"), async (req, res, next) => {
    return assignCaptainAndViceCaptain(req, res, next);
});

export default router;
