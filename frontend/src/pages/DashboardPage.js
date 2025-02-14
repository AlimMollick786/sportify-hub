import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaTachometerAlt, FaUsers, FaFutbol, FaSignOutAlt } from "react-icons/fa";

const Dashboard = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role") || "Player"; // Default role

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="dashboard-container d-flex">
      {/* Sidebar */}
      <div className="sidebar bg-dark text-white p-3">
        <h3 className="text-center mb-4">SportifyHub</h3>
        <ul className="list-unstyled">
          <li className="mb-3">
            <Link to="/" className="text-white text-decoration-none d-flex align-items-center">
              <FaTachometerAlt className="me-2" /> Dashboard
            </Link>
          </li>
          {role === "Admin" && (
            <li className="mb-3">
              <Link to="/manage-users" className="text-white text-decoration-none d-flex align-items-center">
                <FaUsers className="me-2" /> Manage Users
              </Link>
            </li>
          )}
          {role !== "Admin" && (
            <li className="mb-3">
              <Link to="/matches" className="text-white text-decoration-none d-flex align-items-center">
                <FaFutbol className="me-2" /> Matches
              </Link>
            </li>
          )}
          <li className="mt-4">
            <button className="btn btn-danger w-100 d-flex align-items-center" onClick={handleLogout}>
              <FaSignOutAlt className="me-2" /> Logout
            </button>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="content flex-grow-1 p-4">
        <h2>Welcome to Your Dashboard, {role}!</h2>
        <p className="text-muted">Manage your activities and stay updated with the latest matches.</p>

        {/* Example Widgets */}
        <div className="row mt-4">
          <div className="col-md-4">
            <div className="card shadow p-3">
              <h5>Upcoming Matches</h5>
              <p className="text-muted">Check and manage your upcoming games.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow p-3">
              <h5>Team Performance</h5>
              <p className="text-muted">Track your team's statistics and progress.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow p-3">
              <h5>Recent Activities</h5>
              <p className="text-muted">View recent updates and announcements.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
