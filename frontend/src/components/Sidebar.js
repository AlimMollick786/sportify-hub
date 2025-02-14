import React from "react";
import { Link } from "react-router-dom";

const Sidebar = ({ role }) => {
  return (
    <div className="d-flex flex-column p-3 bg-light vh-100" style={{ width: "250px" }}>
      <h4 className="text-center">Sportify Hub</h4>
      <hr />

      <ul className="nav flex-column">
        <li className="nav-item">
          <Link className="nav-link" to="/dashboard">🏠 Dashboard</Link>
        </li>

        {role === "Admin" && (
          <>
            <li className="nav-item">
              <Link className="nav-link" to="/manage-users">👥 Manage Users</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/matches">⚽ Manage Matches</Link>
            </li>
          </>
        )}

        {role === "Team Manager" && (
          <>
            <li className="nav-item">
              <Link className="nav-link" to="/team">🏆 Manage Team</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/schedule">📅 Schedule Matches</Link>
            </li>
          </>
        )}

        {role === "Player" && (
          <>
            <li className="nav-item">
              <Link className="nav-link" to="/matches">⚽ View Matches</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/leaderboard">📊 Leaderboard</Link>
            </li>
          </>
        )}
      </ul>
    </div>
  );
};

export default Sidebar;
