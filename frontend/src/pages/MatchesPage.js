import { useState, useEffect } from "react";
import { fetchMatches, createMatch, updateMatch, deleteMatch } from "../api/matches.js";
import { fetchTeams } from "../api/api.js";
import { toast, ToastContainer } from "react-toastify";
import io from "socket.io-client";

const socket = io("http://localhost:5000", { withCredentials: true });

const MatchesPage = () => {
  const [matches, setMatches] = useState([]);
  const [teams, setTeams] = useState([]); // Fetched teams for match creation
  const [selectedMatch, setSelectedMatch] = useState(null); // Toggle extra match details

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State for creating a new match
  const [teamA, setTeamA] = useState("");
  const [teamB, setTeamB] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");

  // Retrieve user info from localStorage
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));

    loadMatches();
    loadTeams();

    // Listen for real-time match updates via Socket.IO
    const handleMatchUpdate = (update) => {
      console.log("🔄 Real-time Match Update:", update);
      toast.info(`Match ${update.matchId} status updated to ${update.status}`);

      setMatches((prevMatches) =>
        prevMatches.map((match) =>
          match._id === update.matchId
            ? { ...match, status: update.status, result: update.result }
            : match
        )
      );
    };

    socket.on("matchUpdate", handleMatchUpdate);

    return () => {
      socket.off("matchUpdate", handleMatchUpdate);
    };
  }, []);

  // Load all matches
  const loadMatches = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetchMatches();
      console.log("📌 Matches API Response:", response);

      if (!response || !response.success || !Array.isArray(response.matches)) {
        throw new Error("Invalid match response");
      }

      setMatches(response.matches);
    } catch (err) {
      console.error("❌ Error loading matches:", err);
      setError(err.message || "Failed to load matches. Please try again.");
      toast.error(err.message || "Error fetching matches");
    } finally {
      setLoading(false);
    }
  };

  // Load all teams for match creation
  const loadTeams = async () => {
    try {
      const response = await fetchTeams();
      console.log("📌 Teams API Response:", response);

      // Handle both array or { success: true, teams: [...] }
      let teamsArray = [];
      if (Array.isArray(response)) {
        teamsArray = response;
      } else if (response.success && Array.isArray(response.teams)) {
        teamsArray = response.teams;
      } else {
        throw new Error("Invalid teams response");
      }
      setTeams(teamsArray);
    } catch (err) {
      console.error("❌ Error loading teams:", err);
      toast.error(err.message || "Failed to load teams");
    }
  };

  // Create a new match (Admin/Organizer only)
  const handleCreateMatch = async (e) => {
    e.preventDefault();

    // Basic checks
    if (!teamA || !teamB || !date || !location) {
      return toast.error("Please fill all fields");
    }
    if (teamA === teamB) {
      return toast.error("A team cannot play against itself!");
    }

    // 🔹 Find the teams in your local 'teams' array
    const selectedTeamA = teams.find((t) => t._id === teamA);
    const selectedTeamB = teams.find((t) => t._id === teamB);

    // Check if the sports are the same
    if (!selectedTeamA || !selectedTeamB) {
      return toast.error("Invalid teams selected!");
    }
    if (selectedTeamA.sport !== selectedTeamB.sport) {
      return toast.error("Teams must be from the same sport!");
    }

    try {
      const response = await createMatch({ teamA, teamB, date, location });
      console.log("✅ Create Match Response:", response);

      if (!response.success) {
        throw new Error(response.message || "Error creating match");
      }

      setMatches((prev) => [...prev, response.match]);
      toast.success("Match created successfully!");

      // Clear form fields
      setTeamA("");
      setTeamB("");
      setDate("");
      setLocation("");
    } catch (err) {
      console.error("❌ Error creating match:", err);
      toast.error(err.message || "Failed to create match");
    }
  };

  // Update match status (Admin or match creator)
  const handleUpdateMatch = async (matchId, newStatus) => {
    try {
      const response = await updateMatch(matchId, { status: newStatus });
      console.log("✅ Update Match Response:", response);

      if (!response.success) {
        throw new Error(response.message || "Error updating match");
      }

      setMatches((prevMatches) =>
        prevMatches.map((m) => (m._id === matchId ? response.match : m))
      );
      toast.success(`Match status updated to ${newStatus}`);
    } catch (err) {
      console.error("❌ Error updating match:", err);
      toast.error(err.message || "Failed to update match");
    }
  };

  // Delete match (Admin only)
  const handleDeleteMatch = async (matchId) => {
    if (!window.confirm("Are you sure you want to delete this match?")) return;

    try {
      const response = await deleteMatch(matchId);
      console.log("✅ Delete Match Response:", response);

      if (!response.success) {
        throw new Error(response.message || "Error deleting match");
      }

      setMatches((prev) => prev.filter((m) => m._id !== matchId));
      toast.success("Match deleted successfully!");
    } catch (err) {
      console.error("❌ Error deleting match:", err);
      toast.error(err.message || "Failed to delete match");
    }
  };

  const handleMatchClick = (match) => {
    setSelectedMatch(selectedMatch?._id === match._id ? null : match);
  };

  if (loading) {
    return <div className="text-center mt-5">⏳ Loading matches...</div>;
  }

  if (error) {
    return (
      <div className="alert alert-danger text-center mt-5">
        {error}
      </div>
    );
  }

  // Determine if user can create matches (Admin or Organizer)
  const canCreate = user && (user.role === "Admin" || user.role === "Organizer");

  return (
    <div className="container mt-4">
      <h2 className="mb-4">⚽ Matches</h2>

      {canCreate && (
        <form onSubmit={handleCreateMatch} className="mb-4 p-3 border rounded bg-light">
          <h4>Create a Match</h4>
          <div className="mb-2">
            <label className="form-label">Team A</label>
            <select
              className="form-select"
              value={teamA}
              onChange={(e) => setTeamA(e.target.value)}
              required
            >
              <option value="">Select Team A</option>
              {teams.map((team) => (
                <option key={team._id} value={team._id}>
                  {team.name} ({team.sport})
                </option>
              ))}
            </select>
          </div>
          <div className="mb-2">
            <label className="form-label">Team B</label>
            <select
              className="form-select"
              value={teamB}
              onChange={(e) => setTeamB(e.target.value)}
              required
            >
              <option value="">Select Team B</option>
              {teams.map((team) => (
                <option key={team._id} value={team._id}>
                  {team.name} ({team.sport})
                </option>
              ))}
            </select>
          </div>
          <div className="mb-2">
            <label className="form-label">Date</label>
            <input
              type="datetime-local"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
          <div className="mb-2">
            <label className="form-label">Location</label>
            <input
              type="text"
              className="form-control"
              placeholder="Stadium or Place"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Create Match
          </button>
        </form>
      )}

      <div className="row">
        {matches.length > 0 ? (
          matches.map((match) => {
            // Check if current user is match owner or Admin
            const isOwner = user && match.createdBy?._id === user._id;
            const isAdmin = user && user.role === "Admin";

            return (
              <div key={match._id} className="col-md-6 mb-3">
                <div className="card p-3 shadow-sm">
                  <h4
                    onClick={() => handleMatchClick(match)}
                    style={{ cursor: "pointer" }}
                  >
                    {match.teamA?.name || "Unknown Team"} vs{" "}
                    {match.teamB?.name || "Unknown Team"}{" "}
                    {selectedMatch?._id === match._id ? "▲" : "▼"}
                  </h4>
                  <p>
                    <strong>📅 Date:</strong>{" "}
                    {new Date(match.date).toLocaleString()}
                  </p>
                  <p>
                    <strong>📍 Location:</strong>{" "}
                    {match.location || "Not specified"}
                  </p>
                  <p>
                    <strong>🔄 Status:</strong>{" "}
                    <span
                      className={`badge ${
                        match.status === "Pending"
                          ? "bg-primary"
                          : match.status === "Ongoing"
                          ? "bg-warning"
                          : match.status === "Completed"
                          ? "bg-success"
                          : "bg-secondary"
                      }`}
                    >
                      {match.status}
                    </span>
                  </p>
                  {match.status === "Completed" && (
                    <p>
                      <strong>🏆 Result:</strong> {match.result || "TBD"}
                    </p>
                  )}

                  {/* Toggle extra match details */}
                  {selectedMatch?._id === match._id && (
                    <div className="mt-2 p-2 border bg-light">
                      <h5>Match Details</h5>
                      <p>
                        <strong>Created By:</strong>{" "}
                        {match.createdBy?.name || "Unknown"}
                      </p>
                      {(isOwner || isAdmin) && (
                        <div>
                          {/* Update match status */}
                          {match.status !== "Ongoing" && (
                            <button
                              className="btn btn-sm btn-warning me-2"
                              onClick={() =>
                                handleUpdateMatch(match._id, "Ongoing")
                              }
                            >
                              Mark Ongoing
                            </button>
                          )}
                          {match.status !== "Completed" && (
                            <button
                              className="btn btn-sm btn-success me-2"
                              onClick={() =>
                                handleUpdateMatch(match._id, "Completed")
                              }
                            >
                              Mark Completed
                            </button>
                          )}
                          {/* Admin can delete match */}
                          {isAdmin && (
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => handleDeleteMatch(match._id)}
                            >
                              Delete Match
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center">No matches available.</p>
        )}
      </div>

      <ToastContainer />
    </div>
  );
};

export default MatchesPage;
