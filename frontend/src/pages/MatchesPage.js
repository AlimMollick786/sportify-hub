import { useState, useEffect } from "react";
import { fetchMatches, createMatch, deleteMatch, fetchTeams } from "../api/matches.js";
import { toast, ToastContainer } from "react-toastify";

const MatchesPage = () => {
  const [teams, setTeams] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [matchDetails, setMatchDetails] = useState({
    teamA: "",  // Changed from team1 to teamA
    teamB: "",  // Changed from team2 to teamB
    date: "",
    location: "", // Added location field to matchDetails state
  });
  const token = localStorage.getItem("token"); // Token is retrieved here directly

  useEffect(() => {
    loadTeams();
    loadMatches();
  }, []);

  const loadTeams = async () => {
    try {
      const response = await fetchTeams();
      if (Array.isArray(response)) {
        setTeams(response);
      } else {
        setTeams([]);
      }
    } catch (error) {
      toast.error("Failed to load teams!");
      setTeams([]);
    } finally {
      setLoading(false);
    }
  };

  const loadMatches = async () => {
    try {
      const response = await fetchMatches();
      console.log(response); // Add this to inspect the full match object
      setMatches(response);
    } catch (error) {
      toast.error("Failed to load matches!");
    }
  };

  const handleCreateMatch = async (e) => {
    e.preventDefault();

    // Validate that all fields are filled before submitting
    if (!matchDetails.teamA || !matchDetails.teamB || !matchDetails.date || !matchDetails.location) {
      toast.error("Please fill all fields.");
      return;
    }

    try {
      const response = await createMatch(matchDetails, token); // Pass token here
      if (response.success) {
        toast.success("Match created successfully!");
        loadMatches();
        setMatchDetails({ teamA: "", teamB: "", date: "", location: "" });
      } else {
        toast.error(response.message || "Error creating match");
      }
    } catch (error) {
      toast.error("Failed to create match!");
    }
  };

  const handleDeleteMatch = async (matchId) => {
    try {
      const response = await deleteMatch(matchId, token); // Pass token here
      if (response.success) {
        toast.success("Match deleted successfully!");
        loadMatches();
      } else {
        toast.error(response.message || "Error deleting match");
      }
    } catch (error) {
      toast.error("Failed to delete match!");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Create a Match</h2>

      {loading ? (
        <p>Loading teams...</p>
      ) : (
        <form onSubmit={handleCreateMatch}>
          <div className="form-group">
            <select
              value={matchDetails.teamA}  // Updated from team1 to teamA
              onChange={(e) => setMatchDetails({ ...matchDetails, teamA: e.target.value })}
              required
              className="form-control"
            >
              <option value="">Select Team 1</option>
              {teams.map((team) => (
                <option key={team._id} value={team._id}>
                  {team.name} ({team.sport})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <select
              value={matchDetails.teamB}  // Updated from team2 to teamB
              onChange={(e) => setMatchDetails({ ...matchDetails, teamB: e.target.value })}
              required
              className="form-control"
            >
              <option value="">Select Team 2</option>
              {teams.map((team) => (
                <option key={team._id} value={team._id}>
                  {team.name} ({team.sport})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <input
              type="datetime-local"
              value={matchDetails.date}
              onChange={(e) => setMatchDetails({ ...matchDetails, date: e.target.value })}
              required
              className="form-control"
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              value={matchDetails.location}
              onChange={(e) => setMatchDetails({ ...matchDetails, location: e.target.value })}
              required
              className="form-control"
              placeholder="Location"
            />
          </div>

          <button type="submit" className="btn btn-primary">Create Match</button>
        </form>
      )}

      <h2 className="mt-5">Upcoming Matches</h2>
      {matches.length === 0 ? (
        <p>No upcoming matches</p>
      ) : (
        <table className="table mt-3">
          <thead>
            <tr>
              <th>Team 1</th>
              <th>Team 2</th>
              <th>Date</th>
              <th>Location</th> {/* Add column for location */}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {matches.map((match) => (
              <tr key={match._id}>
                <td>{match.teamA?.name || "Unknown Team"}</td>
                <td>{match.teamB?.name || "Unknown Team"}</td>
                <td>{new Date(match.date).toLocaleString()}</td>
                <td>{match.location || "Unknown Location"}</td> {/* Display location */}
                <td>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDeleteMatch(match._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <ToastContainer />
    </div>
  );
};

export default MatchesPage;
