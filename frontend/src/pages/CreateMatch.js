import React, { useState, useEffect } from "react";
import { createMatch } from "../api/matchApi.js";
import { fetchTeams } from "../api/teamApi.js";
import { useAuth } from "../context/AuthContext.js";

const CreateMatch = () => {
  const { token } = useAuth();
  const [teams, setTeams] = useState([]);
  const [matchData, setMatchData] = useState({ teamA: "", teamB: "", sport: "", date: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    // ✅ Load available teams
    const loadTeams = async () => {
      try {
        const data = await fetchTeams();
        setTeams(data);
      } catch (error) {
        console.error("Failed to load teams:", error);
      }
    };
    loadTeams();
  }, []);

  const handleChange = (e) => {
    setMatchData({ ...matchData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      setMessage("You must be logged in as an Organizer to create a match.");
      return;
    }
    try {
      const result = await createMatch(matchData, token);
      setMessage(result.message);
    } catch (error) {
      setMessage(error);
    }
  };

  return (
    <div>
      <h2>Create Match</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <label>Team A:</label>
        <select name="teamA" onChange={handleChange} required>
          <option value="">Select Team A</option>
          {teams.map((team) => (
            <option key={team._id} value={team._id}>
              {team.name}
            </option>
          ))}
        </select>

        <label>Team B:</label>
        <select name="teamB" onChange={handleChange} required>
          <option value="">Select Team B</option>
          {teams.map((team) => (
            <option key={team._id} value={team._id}>
              {team.name}
            </option>
          ))}
        </select>

        <label>Sport:</label>
        <input type="text" name="sport" onChange={handleChange} required />

        <label>Date:</label>
        <input type="date" name="date" onChange={handleChange} required />

        <button type="submit">Create Match</button>
      </form>
    </div>
  );
};

export default CreateMatch;
