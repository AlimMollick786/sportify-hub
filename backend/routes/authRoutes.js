const express = require("express");
const { registerUser } = require("../controllers/authController"); // Ensure this path is correct

const router = express.Router();

router.post("/register", registerUser); // registerUser must be correctly imported

module.exports = router;
