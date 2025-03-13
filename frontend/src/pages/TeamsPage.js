import { useState, useEffect } from "react";
import { fetchTeams, createTeam, joinTeam, leaveTeam, deleteTeam, assignCaptains } from "../api/api.js";
import { toast, ToastContainer } from "react-toastify";

const MAX_PLAYERS = {
  Cricket: 11,
  Football: 11,
  Badminton: 2,
  Tennis: 2,
};

const TeamsPage = () => {
  const [teams, setTeams] = useState([]);
  const [newTeam, setNewTeam] = useState({ name: "", sport: "" });
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [assignCaptain, setAssignCaptain] = useState("");
  const [assignViceCaptain, setAssignViceCaptain] = useState("");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");

    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedToken) setToken(storedToken);

    loadTeams();
  }, []);

  // When selectedTeam changes and if the organizer already set roles,
  // pre-fill the role dropdowns.
  useEffect(() => {
    if (selectedTeam && user?.role === "Organizer") {
      setAssignCaptain(selectedTeam.captain ? selectedTeam.captain._id : "");
      setAssignViceCaptain(selectedTeam.viceCaptain ? selectedTeam.viceCaptain._id : "");
    }
  }, [selectedTeam, user]);

  const loadTeams = async () => {
    try {
      const response = await fetchTeams();
      setTeams(Array.isArray(response) ? response : []);
    } catch (error) {
      toast.error("Failed to load teams!");
      setTeams([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTeam = async (e) => {
    e.preventDefault();
    if (!newTeam.name || !newTeam.sport) {
      toast.error("Fill all fields");
      return;
    }
    try {
      const response = await createTeam(newTeam, token);
      // Check for _id or id in response to determine success
      if (response._id || response.id) {
        // Normalize team object to always have _id
        const team = response._id ? response : { ...response, _id: response.id };
        // Newly created team starts with an empty players array.
        setTeams([...teams, { ...team, players: [] }]);
        // Display success toast with custom icon (green checkmark)
        toast.success("Team created successfully!", { icon: "✅" });
        setNewTeam({ name: "", sport: "" });
      } else {
        toast.error(response.message || "Error creating team");
      }
    } catch (error) {
      toast.error("Failed to create team!");
    }
  };

  const handleJoinTeam = async (teamId, sport, playersCount) => {
    if (playersCount >= MAX_PLAYERS[sport]) {
      return toast.error(`${sport} teams can only have ${MAX_PLAYERS[sport]} players!`);
    }

    const isAlreadyInSport = teams.some(
      (team) => team.sport === sport && team.players.some((player) => player._id === user._id)
    );

    if (isAlreadyInSport) {
      return toast.error("You can only join one team per sport!");
    }

    try {
      const response = await joinTeam(teamId, token);
      if (response.team) {
        setTeams((prevTeams) =>
          prevTeams.map((team) =>
            team._id === teamId ? { ...response.team, players: response.team.players || [] } : team
          )
        );
        toast.success(response.message);
      } else {
        toast.error(response.message || "Error joining team");
      }
    } catch (error) {
      toast.error("Failed to join team!");
    }
  };

  const handleLeaveTeam = async (teamId) => {
    try {
      const response = await leaveTeam(teamId, token);
      if (response.team) {
        setTeams((prevTeams) =>
          prevTeams.map((team) =>
            team._id === teamId ? { ...response.team, players: response.team.players || [] } : team
          )
        );
        toast.success(response.message);
      } else {
        toast.error(response.message || "Error leaving team");
      }
    } catch (error) {
      toast.error("Failed to leave team!");
    }
  };

  const handleDeleteTeam = async (teamId) => {
    if (!window.confirm("Are you sure you want to delete this team?")) return;

    try {
      const response = await deleteTeam(teamId, token);
      if (response.success) {
        setTeams((prevTeams) => prevTeams.filter((team) => team._id !== teamId));
        toast.success("Team deleted successfully!");
      } else {
        toast.error(response.message || "Error deleting team");
      }
    } catch (error) {
      toast.error("Failed to delete team!");
    }
  };

  // Handle assigning captain and vice-captain for a team.
  const handleAssignRoles = async (teamId) => {
    if (!assignCaptain || !assignViceCaptain) {
      return toast.error("Please select both a captain and a vice-captain");
    }
    try {
      const payload = { teamId, captainId: assignCaptain, viceCaptainId: assignViceCaptain };
      const response = await assignCaptains(payload, token);
      if (response.team) {
        setTeams((prevTeams) =>
          prevTeams.map((team) =>
            team._id === teamId ? { ...response.team, players: response.team.players || [] } : team
          )
        );
        setSelectedTeam(response.team);
        toast.success(response.message || "Roles assigned successfully");
      } else {
        toast.error(response.message || "Error assigning roles");
      }
    } catch (error) {
      toast.error("Failed to assign roles!");
    }
  };

  const handleTeamClick = (team) => {
    setSelectedTeam(selectedTeam?._id === team._id ? null : team);
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Teams</h2>

      {user?.role === "Organizer" && (
        <form onSubmit={handleCreateTeam} className="mb-4 p-3 border rounded bg-light">
          <h4>Create a Team</h4>
          <input
            type="text"
            placeholder="Team Name"
            className="form-control mb-2"
            value={newTeam.name}
            onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
            required
          />
          <select
            className="form-control mb-2"
            value={newTeam.sport}
            onChange={(e) => setNewTeam({ ...newTeam, sport: e.target.value })}
            required
          >
            <option value="">Select Sport</option>
            <option value="Cricket">Cricket</option>
            <option value="Football">Football</option>
            <option value="Badminton">Badminton</option>
            <option value="Tennis">Tennis</option>
          </select>
          <button className="btn btn-primary w-100">Create Team</button>
        </form>
      )}

      {loading ? <p>Loading teams...</p> : null}

      <div className="row">
        {teams.length > 0 ? (
          teams.map((team) => (
            <div key={team._id} className="col-md-4 mb-3">
              <div className="card p-3 shadow-sm">
                <div className="d-flex justify-content-between align-items-center">
                  <h4 onClick={() => handleTeamClick(team)} style={{ cursor: "pointer" }}>
                    {team.name} {selectedTeam?._id === team._id ? "▲" : "▼"}
                  </h4>
                  <span className="badge bg-success">{team.sport}</span>
                </div>

                <p>
                  👥 Players: {team.players.length} / {MAX_PLAYERS[team.sport]}
                </p>

                {selectedTeam?._id === team._id && (
                  <div className="border p-3 rounded bg-light">
                    <h5>
                      {team.name} - {team.sport}
                    </h5>
                    <p>
                      <strong>Sport:</strong> {team.sport}
                    </p>
                    {team.captain && (
                      <p>
                        <strong>Captain:</strong> {team.captain.name}
                      </p>
                    )}
                    {team.viceCaptain && (
                      <p>
                        <strong>Vice-Captain:</strong> {team.viceCaptain.name}
                      </p>
                    )}
                    <h6>Team Members:</h6>
                    {team.players.length > 0 ? (
                      <ul>
                        {team.players.map((player) => (
                          <li key={player._id}>{player.name}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>No members yet.</p>
                    )}

                    {/* Organizer Role Assignment UI */}
                    {user?.role === "Organizer" && team.organizer?._id === user._id && (
                      <div className="mt-3">
                        <h6>Assign Roles</h6>
                        <div className="mb-2">
                          <label className="form-label">Captain:</label>
                          <select
                            className="form-control"
                            value={assignCaptain}
                            onChange={(e) => setAssignCaptain(e.target.value)}
                          >
                            <option value="">Select Captain</option>
                            {team.players.map((player) => (
                              <option key={player._id} value={player._id}>
                                {player.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="mb-2">
                          <label className="form-label">Vice-Captain:</label>
                          <select
                            className="form-control"
                            value={assignViceCaptain}
                            onChange={(e) => setAssignViceCaptain(e.target.value)}
                          >
                            <option value="">Select Vice-Captain</option>
                            {team.players.map((player) => (
                              <option key={player._id} value={player._id}>
                                {player.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <button
                          className="btn btn-info w-100"
                          onClick={() => handleAssignRoles(team._id)}
                        >
                          Assign Roles
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {user?.role === "Player" ? (
                  team.players.some((player) => player._id === user._id) ? (
                    <button className="btn btn-danger w-100" onClick={() => handleLeaveTeam(team._id)}>
                      Leave Team
                    </button>
                  ) : (
                    <button
                      className="btn btn-success w-100"
                      onClick={() => handleJoinTeam(team._id, team.sport, team.players.length)}
                      disabled={team.players.length >= MAX_PLAYERS[team.sport]}
                    >
                      {team.players.length >= MAX_PLAYERS[team.sport] ? "Team Full" : "Join Team"}
                    </button>
                  )
                ) : user?.role === "Organizer" ? (
                  <button className="btn btn-danger w-100" onClick={() => handleDeleteTeam(team._id)}>
                    Delete Team
                  </button>
                ) : null}
              </div>
            </div>
          ))
        ) : (
          <p>No teams available.</p>
        )}
      </div>

      <ToastContainer />
    </div>
  );
};

export default TeamsPage;
