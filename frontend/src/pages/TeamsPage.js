import { useState, useEffect } from "react";
import { fetchTeams, createTeam, joinTeam, leaveTeam, deleteTeam } from "../api.js";
import { toast, ToastContainer } from "react-toastify";

const MAX_PLAYERS = {
  Cricket: 11,
  Football: 11,
  Badminton: 2,
  Tennis: 2
};

const TeamsPage = () => {
  const [teams, setTeams] = useState([]);
  const [newTeam, setNewTeam] = useState({ name: "", sport: "" });
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTeam, setSelectedTeam] = useState(null); // Selected team for details

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");

    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedToken) setToken(storedToken);

    loadTeams();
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

  const handleCreateTeam = async (e) => {
    e.preventDefault();
    if (!newTeam.name || !newTeam.sport) return toast.error("Fill all fields");

    try {
      const response = await createTeam(newTeam, token);
      if (response._id) {
        setTeams([...teams, { ...response, players: [] }]);
        toast.success("Team created successfully!");
        setNewTeam({ name: "", sport: "" });
      } else {
        toast.error(response.message || "Error creating team");
      }
    } catch (error) {
      toast.error("Failed to create team!");
    }
  };

  const handleJoinTeam = async (teamId, sport, playersCount) => {
    // Check if the team has reached the max player limit
    if (playersCount >= MAX_PLAYERS[sport]) {
      return toast.error(`${sport} teams can only have ${MAX_PLAYERS[sport]} players!`);
    }

    // Check if user is already in a team for this sport
    const isAlreadyInSport = teams.some((team) =>
      team.sport === sport && team.players.some((player) => player._id === user._id)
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
                <h3 onClick={() => handleTeamClick(team)} style={{ cursor: "pointer" }}>
                  {team.name} {selectedTeam?._id === team._id ? "▲" : "▼"}
                </h3>
                <p>Sport: {team.sport}</p>
                <p>Players: {team.players.length} / {MAX_PLAYERS[team.sport]}</p>

                {selectedTeam?._id === team._id && (
                  <div className="border p-2 rounded bg-light">
                    <h5>Team Members:</h5>
                    {team.players.length > 0 ? (
                      <ul>
                        {team.players.map((player) => (
                          <li key={player._id}>{player.name}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>No members yet.</p>
                    )}
                  </div>
                )}

                {/* Player actions: Join or Leave */}
                {user?.role === "Player" ? (
                  team.players.some((player) => player._id === user._id) ? (
                    <button className="btn btn-danger" onClick={() => handleLeaveTeam(team._id)}>
                      Leave Team
                    </button>
                  ) : (
                    <button
                      className="btn btn-success"
                      onClick={() => handleJoinTeam(team._id, team.sport, team.players.length)}
                      disabled={team.players.length >= MAX_PLAYERS[team.sport]}
                    >
                      {team.players.length >= MAX_PLAYERS[team.sport] ? "Team Full" : "Join Team"}
                    </button>
                  )
                ) : user?.role === "Organizer" ? (
                  <button className="btn btn-danger" onClick={() => handleDeleteTeam(team._id)}>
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
