import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTeam } from "../../api/teamApi.js";

const CreateTeam = () => {
  const [teamName, setTeamName] = useState("");
  const [sport, setSport] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
  
    try {
      await createTeam({ name: teamName, sport });
      navigate("/teams");
    } catch (err) {
      setError(err.response?.data?.message || "Error creating team");
    }
  };
  

  return (
    <div className="container mt-5">
      <h2>Create a Team</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Team Name</label>
          <input
            type="text"
            className="form-control"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Sport</label>
          <input
            type="text"
            className="form-control"
            value={sport}
            onChange={(e) => setSport(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">Create Team</button>
      </form>
    </div>
  );
};

export default CreateTeam;
