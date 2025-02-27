import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar.js";  
import LoginPage from "./pages/LoginPage.js";
import RegisterPage from "./pages/RegisterPage.js";
import HomePage from "./pages/HomePage.js";
import DashboardPage from "./pages/DashboardPage.js";
import TeamsPage from "./pages/TeamsPage.js";  
import TeamDetailsPage from "./pages/TeamDetailsPage.js"; // ✅ Import Team Details Page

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
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/teams" element={<TeamsPage />} />  {/* ✅ Teams Page Route */}
        <Route path="/teams/:teamId" element={<TeamDetailsPage />} />  {/* ✅ Team Details Page */}
      </Routes>
    </Router>
  );
}

export default App;
