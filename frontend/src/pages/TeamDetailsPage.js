import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTeamById } from "../api/api.js";

const TeamDetailsPage = () => {
  const { teamId } = useParams();
  const [team, setTeam] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeamDetails = async () => {
      try {
        const response = await getTeamById(teamId);
        if (response.team) {
          setTeam(response.team);
        }
      } catch (error) {
        console.error("Error fetching team details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamDetails();
  }, [teamId]);

  if (loading) return <p>Loading...</p>;
  if (!team) return <p>Team not found.</p>;

  return (
    <div className="container mt-4">
      <h2>{team.name}</h2>
      <p>Sport: {team.sport}</p>
      <h4>Members:</h4>
      <ul>
        {team.members.length > 0 ? (
          team.members.map((member) => (
            <li key={member._id}>{member.name} ({member.email})</li>
          ))
        ) : (
          <p>No members yet.</p>
        )}
      </ul>
    </div>
  );
};

export default TeamDetailsPage;
 
