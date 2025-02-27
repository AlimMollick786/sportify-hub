import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["Organizer", "Player"], default: "Player" },
});

const User = mongoose.models.User || mongoose.model("User", userSchema);  // ✅ Prevent Overwrite

export default User;
