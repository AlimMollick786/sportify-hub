import axios from "axios";

const API_URL = "http://localhost:5000/api/matches"; // Backend API URL

// Fetch all matches
export const getMatches = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching matches:", error);
    return [];
  }
};

// Create a new match
export const createMatch = async (matchData) => {
  try {
    const response = await axios.post(API_URL, matchData);
    return response.data;
  } catch (error) {
    console.error("Error creating match:", error);
    return null;
  }
};

// Update match
export const updateMatch = async (id, matchData) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, matchData);
    return response.data;
  } catch (error) {
    console.error("Error updating match:", error);
    return null;
  }
};

// Delete match
export const deleteMatch = async (id) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    return true;
  } catch (error) {
    console.error("Error deleting match:", error);
    return false;
  }
};
