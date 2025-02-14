import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-light bg-light px-3">
      <span className="navbar-brand">Sportify Hub</span>
      <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
    </nav>
  );
};

export default Navbar;
 
