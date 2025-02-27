import express from "express";
import { getDashboardData } from "../controllers/dashboardController.js";
import { protect } from "../middleware/authMiddleware.js"; // Ensure authentication

const router = express.Router();

router.get("/", protect, getDashboardData); // Protect dashboard route

export default router;
