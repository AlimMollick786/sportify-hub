const API_BASE_URL = "http://localhost:5000/api/teams";

// ✅ Utility function to handle responses
const handleResponse = async (res) => {
  try {
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || `HTTP Error: ${res.status}`);
    return data;
  } catch (error) {
    console.error("🚨 API Error:", error);
    return { error: error.message || "Something went wrong" };
  }
};

// ✅ Common Fetch Function
const fetchRequest = async (endpoint, method = "GET", body = null) => {
  try {
    const options = {
      method,
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    };
    if (body) options.body = JSON.stringify(body);

    const res = await fetch(`${API_BASE_URL}${endpoint}`, options);
    return await handleResponse(res);
  } catch (error) {
    console.error(`🔥 Error in ${method} ${endpoint}:`, error);
    return { error: error.message };
  }
};

// ✅ Fetch all teams
export const fetchTeams = () => fetchRequest("/");

// ✅ Get a single team by ID
export const getTeamById = (teamId) => fetchRequest(`/${teamId}`);

// ✅ Create a new team
export const createTeam = (teamData) => fetchRequest("/", "POST", teamData);

// ✅ Join a team (Updated to PATCH)
export const joinTeam = (teamId) => fetchRequest(`/${teamId}/join`, "PATCH");

// ✅ Leave a team (Updated to PATCH)
export const leaveTeam = (teamId) => fetchRequest(`/${teamId}/leave`, "PATCH");

// ✅ Update team details
export const updateTeam = (teamId, teamData) => fetchRequest(`/${teamId}`, "PUT", teamData);

// ✅ Delete a team
export const deleteTeam = (teamId) => fetchRequest(`/${teamId}`, "DELETE");

// ✅ Assign Captain and Vice-Captain
export const assignCaptains = (teamData) => fetchRequest("/assign-captains", "POST", teamData);
