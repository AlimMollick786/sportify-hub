import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const DashboardPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Retrieve stored user data from localStorage
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      // If no user data, redirect to login
      navigate("/login");
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [navigate]);

  if (!user) {
    return <div className="text-center mt-5">Loading dashboard...</div>;
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center">Dashboard</h2>
      <div className="mt-4">
        <h3>Welcome, {user.name}!</h3>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
        {user.role === "Player" && <p><strong>Sport:</strong> {user.sport}</p>}
      </div>
    </div>
  );
};

export default DashboardPage;
