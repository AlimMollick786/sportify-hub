const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "http://localhost:5000/api";

// Helper function to handle API responses
const handleResponse = async (res) => {
  try {
    // Read response as text first
    const text = await res.text();
    const data = text ? JSON.parse(text) : {};
    if (!res.ok) {
      throw new Error(data.message || `HTTP Error: ${res.status}`);
    }
    return data;
  } catch (error) {
    console.error("❌ Error parsing JSON or bad response:", error);
    throw new Error("Invalid API response. Check server logs.");
  }
};

// Since the token is stored in an HTTP‑only cookie, we don't need to add it manually.
// The cookie will be sent automatically with credentials: "include".

// General fetch function for API requests
const fetchRequest = async (endpoint, method = "GET", body = null, customHeaders = {}) => {
  const isFormData = body instanceof FormData;
  const headers = isFormData
    ? { ...customHeaders } // Do not set Content-Type for FormData
    : { "Content-Type": "application/json", ...customHeaders };

  const options = {
    method,
    credentials: "include", // Ensure cookies are sent
    headers,
    ...(body && { body: isFormData ? body : JSON.stringify(body) }),
  };

  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, options);
    return await handleResponse(res);
  } catch (error) {
    console.error(`❌ API Request Failed [${method} ${endpoint}]:`, error.message);
    throw error;
  }
};

/// 🔹 MATCHES API
export const fetchMatches = async () => {
  const response = await fetchRequest("/matches");
  console.log("✅ Matches API Response:", response);
  return response;
};

export const getMatchById = (matchId) => fetchRequest(`/matches/${matchId}`);
export const createMatch = (matchData) => fetchRequest("/matches", "POST", matchData);
export const updateMatch = (matchId, matchData) => fetchRequest(`/matches/${matchId}`, "PUT", matchData);
export const deleteMatch = (matchId) => fetchRequest(`/matches/${matchId}`, "DELETE");
export const joinMatch = (matchId) => fetchRequest(`/matches/${matchId}/join`, "POST");

/// 🔹 TEAMS API
export const fetchTeams = async () => {
  const response = await fetchRequest("/teams");
  console.log("✅ Teams API Response:", response);
  return response;
};

export const getTeamById = (teamId) => fetchRequest(`/teams/${teamId}`);
export const createTeam = (teamData) => fetchRequest("/teams", "POST", teamData);
export const updateTeam = (teamId, teamData) => fetchRequest(`/teams/${teamId}`, "PUT", teamData);
export const deleteTeam = (teamId) => fetchRequest(`/teams/${teamId}`, "DELETE");

/// 🔹 AUTH API
export const loginUser = (loginData) => fetchRequest("/auth/login", "POST", loginData);
export const logoutUser = () => fetchRequest("/auth/logout", "POST");
export const getUserProfile = () => fetchRequest("/auth/profile");
