const API_BASE_URL = "http://localhost:5000/api";

// Helper function to handle response
const handleResponse = async (res) => {
  try {
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || `HTTP Error: ${res.status}`);
    return data;
  } catch (error) {
    console.error("Error parsing JSON or bad response:", error);
    throw error;
  }
};

// General fetch function to handle requests
const fetchRequest = async (endpoint, method = "GET", body = null, customHeaders = {}) => {
  const options = {
    method,
    credentials: "include",  // Send cookies with the request
    headers: {
      "Content-Type": "application/json",
      ...customHeaders,  // Allow custom headers to be added if needed
    },
  };

  // Add body to request if provided
  if (body) options.body = JSON.stringify(body);

  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, options);
    return await handleResponse(res);
  } catch (error) {
    console.error("Request failed:", error);
    throw error; // Re-throw error after logging it for debugging purposes
  }
};

// Matches API
export const fetchMatches = () => fetchRequest("/matches");  // Fetch all matches
export const getMatchById = (matchId) => fetchRequest(`/matches/${matchId}`);  // Fetch match by ID
export const createMatch = (matchData) => fetchRequest("/matches", "POST", matchData);  // Create a new match
export const updateMatch = (matchId, matchData) => fetchRequest(`/matches/${matchId}`, "PUT", matchData);  // Update an existing match
export const deleteMatch = (matchId) => fetchRequest(`/matches/${matchId}`, "DELETE");  // Delete match by ID

// Teams API
export const fetchTeams = () => fetchRequest("/teams");  // Fetch all teams
export const getTeamById = (teamId) => fetchRequest(`/teams/${teamId}`);  // Fetch team by ID
export const createTeam = (teamData) => fetchRequest("/teams", "POST", teamData);  // Create a new team
export const updateTeam = (teamId, teamData) => fetchRequest(`/teams/${teamId}`, "PUT", teamData);  // Update an existing team
export const deleteTeam = (teamId) => fetchRequest(`/teams/${teamId}`, "DELETE");  // Delete team by ID

// Utility API for handling login/logout, user profile, etc.
export const loginUser = (loginData) => fetchRequest("/auth/login", "POST", loginData);
export const logoutUser = () => fetchRequest("/auth/logout", "POST");
export const getUserProfile = () => fetchRequest("/auth/profile");
