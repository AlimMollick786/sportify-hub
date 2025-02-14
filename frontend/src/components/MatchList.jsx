import React, { useEffect, useState } from "react";
import { getMatches, createMatch, updateMatch, deleteMatch } from "../services/MatchService";

const MatchList = ({ user }) => {
  const [matches, setMatches] = useState([]);
  const [newMatch, setNewMatch] = useState({ teamA: "", teamB: "", scoreA: 0, scoreB: 0 });

  useEffect(() => {
    const fetchMatches = async () => {
      const data = await getMatches();
      setMatches(data);
    };
    fetchMatches();
  }, []);

  // Create Match (Admin Only)
  const handleCreateMatch = async () => {
    const createdMatch = await createMatch(newMatch);
    if (createdMatch) {
      setMatches([...matches, createdMatch]);
      setNewMatch({ teamA: "", teamB: "", scoreA: 0, scoreB: 0 });
    }
  };

  // Update Match (Admin & Organizer Only)
  const handleUpdateMatch = async (id, updatedData) => {
    const updatedMatch = await updateMatch(id, updatedData);
    if (updatedMatch) {
      setMatches(matches.map(match => (match._id === id ? updatedMatch : match)));
    }
  };

  // Delete Match (Admin Only)
  const handleDeleteMatch = async (id) => {
    const success = await deleteMatch(id);
    if (success) {
      setMatches(matches.filter(match => match._id !== id));
    }
  };

  return (
    <div>
      <h2>Matches</h2>

      {/* Admin: Create Match */}
      {user.role === "Admin" && (
        <div>
          <h3>Create Match</h3>
          <input type="text" placeholder="Team A" value={newMatch.teamA} onChange={(e) => setNewMatch({ ...newMatch, teamA: e.target.value })} />
          <input type="text" placeholder="Team B" value={newMatch.teamB} onChange={(e) => setNewMatch({ ...newMatch, teamB: e.target.value })} />
          <button onClick={handleCreateMatch}>Create Match</button>
        </div>
      )}

      <ul>
        {matches.map((match) => (
          <li key={match._id}>
            {match.teamA} vs {match.teamB} - Score: {match.scoreA} - {match.scoreB}

            {/* Admin & Organizer: Update Score */}
            {(user.role === "Admin" || user.role === "Organizer") && (
              <button onClick={() => handleUpdateMatch(match._id, { scoreA: match.scoreA + 1, scoreB: match.scoreB })}>
                Update Score
              </button>
            )}

            {/* Admin Only: Delete Match */}
            {user.role === "Admin" && <button onClick={() => handleDeleteMatch(match._id)}>Delete</button>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MatchList;
