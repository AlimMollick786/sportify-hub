import mongoose from "mongoose";

const matchSchema = new mongoose.Schema(
  {
    teams: [{ type: mongoose.Schema.Types.ObjectId, ref: "Team" }],
    date: { type: Date, required: true },
    location: { type: String, required: true },
    status: { type: String, enum: ["Scheduled", "Ongoing", "Completed"], default: "Scheduled" },
    score: { type: String },
  },
  { timestamps: true }
);

const Match = mongoose.model("Match", matchSchema);
export default Match;
