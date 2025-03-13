import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar.js";  
import LoginPage from "./pages/LoginPage.js";
import RegisterPage from "./pages/RegisterPage.js";
import HomePage from "./pages/HomePage.js";
import DashboardPage from "./pages/DashboardPage.js";
import TeamsPage from "./pages/TeamsPage.js";  
import TeamDetailsPage from "./pages/TeamDetailsPage.js"; 
import MatchesPage from "./pages/MatchesPage.js"; // ✅ Import Matches Page
import EventsPage from "./pages/EventsPage.js";    // ✅ Import Events Page
import EventDetailPage from "./pages/EventDetailPage.js"; // ✅ Import Event Detail Page
import "./App.css"; 

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token") // ✅ Auto-detect if user is logged in
  );

  return (
    <Router>
      {/* ✅ Navbar persists across all pages */}
      <Navbar isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage setIsAuthenticated={setIsAuthenticated} />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* ✅ Protected Routes (Require Login) */}
        <Route 
          path="/dashboard" 
          element={isAuthenticated ? <DashboardPage /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/teams" 
          element={isAuthenticated ? <TeamsPage /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/teams/:teamId" 
          element={isAuthenticated ? <TeamDetailsPage /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/matches" 
          element={isAuthenticated ? <MatchesPage /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/events" 
          element={isAuthenticated ? <EventsPage /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/events/:id" 
          element={isAuthenticated ? <EventDetailPage /> : <Navigate to="/login" />} 
        />
      </Routes>
    </Router>
  );
}

export default App;
