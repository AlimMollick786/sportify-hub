import express from "express";
import {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../controllers/eventController.js";
import { protect } from "../middleware/authMiddleware.js"; // Make sure this path is correct

const router = express.Router();

// --- Debug: Log that eventRoutes.js was loaded ---
console.log("✅ eventRoutes.js loaded");

// PUBLIC ROUTES
router.get("/", getEvents);
router.get("/:id", getEventById);

// PROTECTED ROUTES: require authentication
router.post("/", protect, createEvent);
router.put("/:id", protect, updateEvent);
router.delete("/:id", protect, deleteEvent);

// --- Temporary Test Route (Protected) ---
router.post("/test", protect, (req, res) => {
  console.log("🔵 Test route hit!", req.body);
  res.json({ message: "Test event created" });
});

export default router;
