import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const MatchesPage = () => {
  const navigate = useNavigate();
  const [matches, setMatches] = useState([]);
  const [role, setRole] = useState("");
  const [sport, setSport] = useState(""); // User's selected sport
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = Cookies.get("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchUserAndMatches = async () => {
      try {
        // Fetch user info
        const userRes = await fetch("http://localhost:5000/api/users/profile", {
          method: "GET",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        });

        if (!userRes.ok) throw new Error("Failed to fetch user data");
        const userData = await userRes.json();

        setRole(userData.role);
        setSport(userData.sport);

        // Fetch matches
        const matchesRes = await fetch("http://localhost:5000/api/matches", {
          method: "GET",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        });

        if (!matchesRes.ok) throw new Error("Failed to fetch matches");
        const matchesData = await matchesRes.json();
        
        // Filter matches for Players based on their registered sport
        if (userData.role === "Player") {
          setMatches(matchesData.matches.filter((match) => match.sport === userData.sport));
        } else {
          setMatches(matchesData.matches);
        }
      } catch (error) {
        setError("Failed to load matches. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserAndMatches();
  }, [navigate]);

  if (loading) return <div className="text-center mt-5">Loading matches...</div>;
  if (error) return <div className="alert alert-danger text-center">{error}</div>;

  return (
    <div className="container mt-5">
      <h2 className="text-center">Matches</h2>

      <div className="row">
        {matches.length === 0 ? (
          <div className="alert alert-info text-center">No matches found.</div>
        ) : (
          matches.map((match) => (
            <div key={match._id} className="col-md-4">
              <div className="card p-3 shadow">
                <h5>{match.sport} Match</h5>
                <p>
                  <strong>{match.teamA}</strong> vs <strong>{match.teamB}</strong>
                </p>
                <p>Date: {new Date(match.date).toLocaleDateString()}</p>
                <p>Status: {match.status}</p>

                {/* Admin & Organizer Controls */}
                {(role === "Admin" || role === "Organizer") && match.status !== "Completed" && (
                  <button className="btn btn-success" onClick={() => updateMatchStatus(match._id)}>
                    Mark as Completed
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// 🔥 Update Match Status (For Admin/Organizer)
const updateMatchStatus = async (matchId) => {
  try {
    const response = await fetch(`http://localhost:5000/api/matches/${matchId}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${Cookies.get("token")}`,
      },
      body: JSON.stringify({ status: "Completed" }),
    });

    if (!response.ok) {
      throw new Error("Failed to update match status");
    }

    window.location.reload(); // Refresh the page to show the updated status
  } catch (error) {
    console.error("Error updating match status:", error);
  }
};

export default MatchesPage;
