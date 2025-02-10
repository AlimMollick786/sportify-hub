import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const AboutPage = () => {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold text-primary" href="/">SportifyHub</a>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><Link className="nav-link text-dark" to="/">Home</Link></li>
              <li className="nav-item"><Link className="nav-link text-dark" to="/about">About Us</Link></li>
              <li className="nav-item"><Link className="nav-link text-dark" to="/contact">Contact</Link></li>
              <li className="nav-item"><Link className="nav-link text-dark" to="/profile">Profile</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-5">
        <div className="bg-white p-5 rounded-lg shadow-lg text-center">
          <h1 className="fw-bold text-primary">About SportifyHub</h1>
          <p className="mt-3 text-muted">SportifyHub is a platform to connect sports enthusiasts, organize matches, and track rankings.</p>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
