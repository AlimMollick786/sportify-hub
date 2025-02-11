const express = require("express");
const { registerUser, loginUser, getUserProfile } = require("../controllers/authController"); // ✅ Ensure getUserProfile is imported
const { protect } = require("../middlewares/authMiddleware"); // ✅ Middleware for authentication

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getUserProfile); // ✅ Correctly using getUserProfile

module.exports = router;
