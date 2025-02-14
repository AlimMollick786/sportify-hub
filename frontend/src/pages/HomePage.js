import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import defaultAvatar from "../assets/default-avatar.png"; // Default image

const HomePage = () => {
  const [profilePic, setProfilePic] = useState(localStorage.getItem("profilePic") || defaultAvatar);
  const navigate = useNavigate(); // Hook for navigation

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

  // Function to navigate to the dynamic dashboard
  const handleGoToDashboard = () => {
    navigate("/dashboard"); // Redirects to the dynamic dashboard
  };

  return (
    <>
      <motion.nav
        className="navbar navbar-expand-lg navbar-light bg-light shadow-sm"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        <div className="container">
          <Link className="navbar-brand fw-bold text-primary" to="/">
            SportifyHub
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><Link className="nav-link text-dark" to="/">Home</Link></li>
              <li className="nav-item"><Link className="nav-link text-dark" to="/about">About Us</Link></li>
              <li className="nav-item"><Link className="nav-link text-dark" to="/contact">Contact</Link></li>
              <li className="nav-item">
                <Link to="/profile" className="nav-link">
                  <div style={{ width: "45px", height: "45px", borderRadius: "50%", overflow: "hidden", border: "2px solid #ccc" }}>
                    <img
                      src={profilePic}
                      alt="Profile"
                      className="img-fluid"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </motion.nav>

      <div className="container mt-5">
        <motion.div
          className="bg-white p-5 rounded-lg shadow-lg text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="fw-bold text-primary">Welcome to SportifyHub!</h1>
          <p className="mt-3 text-muted">You have successfully registered.</p>
          <button onClick={handleGoToDashboard} className="btn btn-success mt-3">
            Go to Dashboard
          </button>
        </motion.div>
      </div>
    </>
  );
};

export default HomePage;
