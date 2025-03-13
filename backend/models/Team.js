import mongoose from "mongoose";

const TeamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sport: { type: String, required: true },
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  players: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  captain: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  viceCaptain: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
});

const Team = mongoose.model("Team", TeamSchema);
export default Team;
