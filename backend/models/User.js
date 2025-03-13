import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["Admin", "Player", "Organizer"], required: true },
    sport: { type: String, default: "" }, // Only for Players
    profilePic: { type: String, default: "" },
  },
  { timestamps: true }
);

// 🔹 Ensure sport is only for Players
userSchema.pre("save", function (next) {
  if (this.role !== "Player") {
    this.sport = ""; // Reset sport field for non-players
  }
  next();
});

// 🔹 Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, await bcrypt.genSalt(12)); // More secure hashing
  next();
});

// 🔹 Compare passwords for login
userSchema.methods.matchPassword = function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

// 🔹 Unique index for emails
userSchema.index({ email: 1 }, { unique: true });

const User = mongoose.model("User", userSchema);
export default User;
