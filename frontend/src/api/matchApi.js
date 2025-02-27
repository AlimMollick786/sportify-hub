import axios from "axios";

const API_URL = "http://localhost:5000/api/matches";

// ✅ Get all matches
export const fetchMatches = async (token) => {
  try {
    const response = await axios.get("http://localhost:5000/api/matches", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// ✅ Create a new match (Requires token)
export const createMatch = async (matchData, token) => {
  try {
    const response = await axios.post(API_URL, matchData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};

// ✅ Update match status/result (Admin & Organizer)
export const updateMatch = async (matchId, updateData, token) => {
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await axios.put(`${API_URL}/${matchId}`, updateData, config);
  return response.data;
};

// ✅ Delete a match (Admin only)
export const deleteMatch = async (matchId, token) => {
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await axios.delete(`${API_URL}/${matchId}`, config);
  return response.data;
};
