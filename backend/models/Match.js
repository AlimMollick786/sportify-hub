import mongoose from "mongoose";

const matchSchema = new mongoose.Schema(
  {
    teamA: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
    teamB: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
    date: { type: Date, required: true, index: true },
    location: { type: String, required: true },
    status: {
      type: String,
      enum: ["Upcoming", "Ongoing", "Completed"],
      default: "Upcoming",
      index: true,
    },
    result: {
      type: String,
      validate: {
        validator: function (v) {
          // Accepts an empty string or "X-Y" format
          return !v || /^\d+-\d+$/.test(v);
        },
        message: "Result must be in the format 'X-Y'.",
      },
    },
    featured: { type: Boolean, default: false, index: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    participants: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
      default: [],
      validate: {
        validator: function (participants) {
          // Ensures no duplicate user IDs in participants
          return new Set(participants.map((p) => p.toString())).size === participants.length;
        },
        message: "A user can join a match only once.",
      },
    },
  },
  { timestamps: true }
);

// 🔹 Pre-save Hook to Ensure Teams are Different
matchSchema.pre("save", function (next) {
  if (this.teamA.toString() === this.teamB.toString()) {
    return next(new Error("A team cannot play against itself."));
  }
  next();
});

const Match = mongoose.model("Match", matchSchema);
export default Match;
