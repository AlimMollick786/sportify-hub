import mongoose from "mongoose";
import Team from "../models/Team.js";  // ✅ Correct import for Team model
import User from "../models/User.js";  // ✅ Import User model to register schema

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/sportifyhub", {});

// Function to test population
const testPopulation = async () => {
  try {
    const teams = await Team.find()
      .populate("players", "name email")    // Populate players with name & email
      .populate("organizer", "name email"); // Populate organizer with name & email

    console.log("🎯 Populated teams:", JSON.stringify(teams, null, 2));
  } catch (error) {
    console.error("❌ Error fetching teams:", error);
  } finally {
    mongoose.connection.close();
  }
};

// Run the function
testPopulation();
