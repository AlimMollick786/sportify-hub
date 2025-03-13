import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchTeams, joinTeam, leaveTeam } from "../api/api.js";

const DashboardPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [teams, setTeams] = useState([]);
  const [newsArticles, setNewsArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newsLoading, setNewsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (!storedUser) {
        navigate("/login");
      } else {
        setUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.error("Error loading user data:", err);
      navigate("/login");
    }
  }, [navigate]);

  // Fetch teams when user is set
  useEffect(() => {
    if (user) {
      const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
          const fetchedTeams = await fetchTeams();
          setTeams(fetchedTeams);
        } catch (err) {
          console.error("Error fetching teams:", err);
          setError("Failed to load teams. Please try again.");
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }
  }, [user]);

  // Fetch sports news using NewsAPI
  useEffect(() => {
    const fetchNewsArticles = async () => {
      setNewsLoading(true);
      try {
        const response = await fetch(
          "https://newsapi.org/v2/top-headlines?category=sports&apiKey=d6a1db4eb9f94862a10945465d2dd385"
        );
        const data = await response.json();
        if (data.articles) {
          setNewsArticles(data.articles);
        }
      } catch (err) {
        console.error("Error fetching news articles:", err);
      } finally {
        setNewsLoading(false);
      }
    };
    fetchNewsArticles();
  }, []);

  // Join team handler
  const handleJoinTeam = async (teamId) => {
    try {
      const result = await joinTeam(teamId);
      if (result.error) {
        setError(result.error);
      } else {
        setTeams((prevTeams) =>
          prevTeams.map((team) =>
            team._id === teamId
              ? { ...team, members: [...(team.members || []), user._id] }
              : team
          )
        );
      }
    } catch (err) {
      console.error("Error joining team:", err);
      setError("Failed to join the team. Please try again.");
    }
  };

  // Leave team handler
  const handleLeaveTeam = async (teamId) => {
    try {
      const result = await leaveTeam(teamId);
      if (result.error) {
        setError(result.error);
      } else {
        setTeams((prevTeams) =>
          prevTeams.map((team) =>
            team._id === teamId
              ? {
                  ...team,
                  members: (team.members || []).filter(
                    (member) => member !== user._id
                  ),
                }
              : team
          )
        );
      }
    } catch (err) {
      console.error("Error leaving team:", err);
      setError("Failed to leave the team. Please try again.");
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading dashboard...</div>;
  }

  if (error) {
    return <div style={styles.loading}>{error}</div>;
  }

  return (
    <div style={styles.dashboardContainer}>
      {/* USER INFO CARD */}
      <div style={styles.dashboardCard}>
        <h2 style={styles.dashboardTitle}>Dashboard</h2>
        <div style={styles.dashboardContent}>
          <h3 style={styles.welcomeText}>Welcome, {user.name}! 🎉</h3>
          <div style={styles.userInfo}>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Role:</strong> {user.role}
            </p>
            {user.role === "Player" && (
              <p>
                <strong>Sport:</strong> {user.sport}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* TEAMS CARD */}
      <div style={styles.card}>
        <h4 style={{ marginBottom: "15px" }}>My Teams</h4>
        {teams.length > 0 ? (
          <ul style={styles.listGroup}>
            {teams.map((team) => {
              const isMember =
                Array.isArray(team.members) && team.members.includes(user._id);
              return (
                <li key={team._id} style={styles.listGroupItem}>
                  <div>
                    <strong>{team.name}</strong> - {team.sport}
                  </div>
                  {isMember ? (
                    <button
                      style={{ ...styles.button, ...styles.dangerButton }}
                      onClick={() => handleLeaveTeam(team._id)}
                    >
                      Leave Team
                    </button>
                  ) : (
                    <button
                      style={{ ...styles.button, ...styles.primaryButton }}
                      onClick={() => handleJoinTeam(team._id)}
                    >
                      Join Team
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <p>No teams found. You can create or join a team.</p>
        )}
      </div>

      {/* ADMIN/ORGANIZER ACTIONS CARD */}
      {(user.role === "Admin" || user.role === "Organizer") && (
        <div style={styles.card}>
          <h4 style={{ marginBottom: "15px" }}>Admin/Organizer Actions</h4>
          <div>
            <button
              style={{ ...styles.button, ...styles.primaryButton }}
              onClick={() => navigate("/teams")}
            >
              Go to Teams Page
            </button>
            <button
              style={{ ...styles.button, ...styles.primaryButton }}
              onClick={() => navigate("/matches")}
            >
              Go to Matches Page
            </button>
          </div>
        </div>
      )}

      {/* NEWS CARD */}
      <div style={styles.card}>
        <h4 style={{ marginBottom: "15px" }}>Latest Sports News</h4>
        {newsLoading ? (
          <p>Loading news...</p>
        ) : newsArticles.length > 0 ? (
          <ul style={styles.listGroup}>
            {newsArticles.map((article, index) => (
              <li key={index} style={styles.listGroupItem}>
                <h5 style={{ margin: "0 0 5px 0" }}>{article.title}</h5>
                <p style={{ margin: "0 0 5px 0" }}>{article.description}</p>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.link}
                >
                  Read more
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p>No news available at the moment.</p>
        )}
      </div>
    </div>
  );
};

const styles = {
  dashboardContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    minHeight: "100vh",
    /* 
      Replace the gradient with your background image:
      - The path assumes you placed your image in /public/images
      - If placed elsewhere, adjust accordingly
    */
    background: "url('/images/sports-bg.png') no-repeat center center fixed",
    backgroundSize: "cover",
    padding: "20px",
    color: "white",
  },
  dashboardCard: {
    background: "white",
    color: "#333",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0, 0, 0, 0.2)",
    width: "80%",
    maxWidth: "1200px",
    textAlign: "center",
    marginBottom: "20px",
    animation: "fadeIn 0.5s ease-in-out",
  },
  dashboardTitle: {
    fontSize: "2rem",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#007bff",
  },
  dashboardContent: {
    // Additional styling if needed
  },
  welcomeText: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    marginBottom: "15px",
  },
  userInfo: {
    fontSize: "1.1rem",
    lineHeight: "1.6",
    background: "#f8f9fa",
    padding: "15px",
    borderRadius: "8px",
    boxShadow: "0 3px 8px rgba(0, 0, 0, 0.1)",
    textAlign: "left",
  },
  card: {
    background: "white",
    color: "#333",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0, 0, 0, 0.2)",
    width: "80%",
    maxWidth: "1200px",
    marginBottom: "20px",
    textAlign: "center",
  },
  listGroup: {
    listStyleType: "none",
    padding: 0,
    margin: 0,
  },
  listGroupItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#f8f9fa",
    padding: "10px 15px",
    marginBottom: "10px",
    borderRadius: "5px",
  },
  button: {
    padding: "10px 20px",
    margin: "5px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
  },
  primaryButton: {
    backgroundColor: "#007bff",
    color: "white",
  },
  dangerButton: {
    backgroundColor: "#dc3545",
    color: "white",
  },
  link: {
    color: "#007bff",
    textDecoration: "none",
    fontWeight: "bold",
  },
  loading: {
    fontSize: "1.2rem",
    fontWeight: "bold",
    textAlign: "center",
    marginTop: "5rem",
  },
};

export default DashboardPage;
