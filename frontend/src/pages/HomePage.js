import React from "react";
import "bootstrap/dist/css/bootstrap.min.css"; // Ensure Bootstrap is imported

const HomePage = () => {
  return (
    <div className="container mt-5">
      <div className="bg-white p-5 rounded-lg shadow-lg text-center">
        <h1 className="fw-bold text-primary">Welcome to SportifyHub!</h1>
        <p className="mt-3 text-muted">You have successfully registered.</p>
        <a href="/dashboard" className="btn btn-success mt-3">
          Go to Dashboard
        </a>
      </div>
    </div>
  );
};

export default HomePage;
