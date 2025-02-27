import express from "express";
import { protect, adminOnly, authorizeRoles } from "../middleware/authMiddleware.js"; // Added authorizeRoles for flexibility
import {
  getAllMatches,
  getMatchById,
  createMatch,
  updateMatch,
  deleteMatch,
} from "../controllers/matchController.js";

const router = express.Router();

// Route to get all matches - Everyone can view
router.get("/", async (req, res, next) => {
  console.log("Received request to fetch all matches...");
  try {
    await getAllMatches(req, res);
  } catch (error) {
    console.error("Error in GET /matches route:", error);
    next(error); // Pass error to the error handler
  }
});

// Route to get a match by ID - Everyone can view
router.get("/:id", async (req, res, next) => {
  console.log(`Received request to fetch match by ID: ${req.params.id}...`);
  try {
    await getMatchById(req, res);
  } catch (error) {
    console.error("Error in GET /matches/:id route:", error);
    next(error); // Pass error to the error handler
  }
});

// Route to create a match - Admins and Organizers can create matches
router.post("/", protect, authorizeRoles("Admin", "Organizer"), async (req, res, next) => {
  console.log("Received request to create a match...");
  try {
    await createMatch(req, res);
  } catch (error) {
    console.error("Error in POST /matches route:", error);
    next(error); // Pass error to the error handler
  }
});

// Route to update a match - Only Organizers of the match or Admins can update
router.put("/:id", protect, authorizeRoles("Admin", "Organizer"), async (req, res, next) => {
  console.log(`Received request to update match with ID: ${req.params.id}...`);
  try {
    await updateMatch(req, res);
  } catch (error) {
    console.error("Error in PUT /matches/:id route:", error);
    next(error); // Pass error to the error handler
  }
});

// Route to delete a match - Only Admins can delete
router.delete("/:id", protect, adminOnly, async (req, res, next) => {
  console.log(`Received request to delete match with ID: ${req.params.id}...`);
  try {
    await deleteMatch(req, res);
  } catch (error) {
    console.error("Error in DELETE /matches/:id route:", error);
    next(error); // Pass error to the error handler
  }
});

export default router;
