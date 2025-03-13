import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import defaultAvatar from "../assets/default-avatar.png";

const HomePage = () => {
  const navigate = useNavigate();
  const [profilePic, setProfilePic] = useState(localStorage.getItem("profilePic") || defaultAvatar);

  useEffect(() => {
    const fetchProfilePic = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const response = await fetch("http://localhost:5000/api/auth/profile", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();
        if (response.ok && data.profilePic) {
          setProfilePic(data.profilePic);
          localStorage.setItem("profilePic", data.profilePic);
        }
      } catch (error) {
        console.error("Error fetching profile picture:", error);
      }
    };

    if (!localStorage.getItem("profilePic")) {
      fetchProfilePic();
    }
  }, []);

  const goToDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img src={profilePic} alt="Profile" style={styles.profilePic} />
        <h1 style={styles.heading}>Welcome to <span style={styles.highlight}>SportifyHub!</span></h1>
        <p style={styles.message}>You have successfully registered. 🎉</p>
        <button style={styles.button} onClick={goToDashboard}>
          🚀 Go to Dashboard
        </button>
      </div>
    </div>
  );
};

// Inline Styles
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "linear-gradient(135deg, #28a745, #218838)",
    textAlign: "center",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0, 0, 0, 0.2)",
    textAlign: "center",
    width: "400px",
    animation: "fadeIn 0.5s ease-in-out",
  },
  profilePic: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "15px",
    border: "4px solid #28a745",
  },
  heading: {
    fontSize: "1.8rem",
    fontWeight: "bold",
    marginBottom: "10px",
    color: "#333",
  },
  highlight: {
    color: "#28a745",
  },
  message: {
    fontSize: "1.1rem",
    color: "#555",
    marginBottom: "20px",
  },
  button: {
    background: "#28a745",
    color: "#fff",
    border: "none",
    padding: "12px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "1rem",
    transition: "0.3s ease",
  },
};

export default HomePage;
