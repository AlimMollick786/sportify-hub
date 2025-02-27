import axios from "axios";

const API_URL = "http://localhost:5000/api/teams"; // Ensure this matches the backend

export const createTeam = async (teamData) => {
  try {
    const response = await axios.post(API_URL, teamData, {
      withCredentials: true, // ✅ Ensure cookies are sent
      headers: { "Content-Type": "application/json" }, // Fix typo in Content-Type
    });

    return response.data;
  } catch (error) {
    console.error("Error creating team:", error.response?.data || error);
    throw error;
  }
};

export const fetchTeams = async () => {
  try {
    const response = await axios.get(API_URL, { withCredentials: true }); // ✅ Ensure cookies are sent
    return response.data;
  } catch (error) {
    console.error("Error fetching teams:", error.response?.data || error.message);
    throw error;
  }
};
