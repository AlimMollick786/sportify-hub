import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Sidebar = () => {
  return (
    <div className="d-flex flex-column p-3 bg-dark text-white vh-100" style={{ width: "250px" }}>
      <h4 className="text-center">Dashboard</h4>
      <ul className="nav flex-column">
        <li className="nav-item">
          <Link to="/dashboard" className="nav-link text-white">🏠 Dashboard</Link>
        </li>
        <li className="nav-item">
          <Link to="/matches" className="nav-link text-white">⚽ Matches</Link>
        </li>
        <li className="nav-item">
          <Link to="/teams" className="nav-link text-white">👥 Teams</Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
