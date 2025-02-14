import React, { useEffect, useState } from "react";
import { getMatches, createMatch, updateMatch, deleteMatch } from "../api/matchService";
import "./Matches.css";

const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [newMatch, setNewMatch] = useState({ teamA: "", teamB: "", scoreA: 0, scoreB: 0, status: "upcoming", date: "" });

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    const data = await getMatches();
    setMatches(data);
  };

  const handleCreateMatch = async () => {
    if (!newMatch.teamA || !newMatch.teamB || !newMatch.date) {
      alert("Please fill all required fields!");
      return;
    }

    const createdMatch = await createMatch(newMatch);
    if (createdMatch) {
      setMatches([...matches, createdMatch]);
      setNewMatch({ teamA: "", teamB: "", scoreA: 0, scoreB: 0, status: "upcoming", date: "" });
    }
  };

  const handleDeleteMatch = async (id) => {
    if (window.confirm("Are you sure you want to delete this match?")) {
      const success = await deleteMatch(id);
      if (success) {
        setMatches(matches.filter((match) => match._id !== id));
      }
    }
  };

  return (
    <div className="matches-container">
      <h2>Manage Matches</h2>

      {/* Form to Create Match */}
      <div className="match-form">
        <input type="text" placeholder="Team A" value={newMatch.teamA} onChange={(e) => setNewMatch({ ...newMatch, teamA: e.target.value })} />
        <input type="text" placeholder="Team B" value={newMatch.teamB} onChange={(e) => setNewMatch({ ...newMatch, teamB: e.target.value })} />
        <input type="date" value={newMatch.date} onChange={(e) => setNewMatch({ ...newMatch, date: e.target.value })} />
        <button onClick={handleCreateMatch}>Add Match</button>
      </div>

      {/* Matches List */}
      <table className="matches-table">
        <thead>
          <tr>
            <th>Team A</th>
            <th>Team B</th>
            <th>Score</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {matches.map((match) => (
            <tr key={match._id}>
              <td>{match.teamA}</td>
              <td>{match.teamB}</td>
              <td>
                {match.scoreA} - {match.scoreB}
              </td>
              <td className={`status ${match.status}`}>{match.status}</td>
              <td>{new Date(match.date).toLocaleDateString()}</td>
              <td>
                <button className="delete-btn" onClick={() => handleDeleteMatch(match._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Matches;
