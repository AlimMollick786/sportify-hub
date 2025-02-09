import React from "react";
import { Link } from "react-router-dom";
import '../App.css';  // Instead of './App.css'

import { FaTachometerAlt, FaCalendarAlt, FaFutbol, FaUser, FaSignOutAlt } from "react-icons/fa";

const Sidebar = () => {
  return (
    <div class="sidebar">
    <h1>🏆 Sportify Hub</h1>
    <ul>
        <li><a href="/dashboard" class="active">🏠 Dashboard</a></li>
        <li><a href="/matches">⚽ Matches</a></li>
        <li><a href="/events">📅 Events</a></li>
    </ul>
    
    <div class="section-title">ACCOUNT PAGES</div>
    <ul>
        <li><a href="/profile">👤 Profile</a></li>
        <li><a href="/signin">🔑 Sign In</a></li>
        <li><a href="/signup">📝 Sign Up</a></li>
    </ul>
</div>

  );
};

export default Sidebar;
