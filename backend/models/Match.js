import mongoose from "mongoose";

const matchSchema = new mongoose.Schema(
  {
    teamA: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
    teamB: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
    date: { type: Date, required: true },
    location: { type: String, required: true },
    status: { type: String, enum: ["Pending", "Ongoing", "Completed"], default: "Pending" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    score: { type: String } // e.g., "2-1" (Optional)
  },
  { timestamps: true }
);

export default mongoose.model("Match", matchSchema);
