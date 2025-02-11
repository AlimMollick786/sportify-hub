const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["Player", "Organizer", "Admin"], default: "Player" },
  sport: { type: String, enum: ["Cricket", "Football", "Badminton"], default: "" },
  profilePic: { type: String, default: "" },
});

const User = mongoose.model("User", userSchema);
module.exports = User;
