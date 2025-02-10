import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ProfilePage from "./pages/ProfilePage";

function App() {
  const [isRegistered, setIsRegistered] = useState(() => {
    return localStorage.getItem("isRegistered") === "true";
  });

  useEffect(() => {
    localStorage.setItem("isRegistered", isRegistered);
  }, [isRegistered]);

  return (
    <Routes>
      {/* Default route redirects to Register/Login */}
      <Route path="/" element={<Navigate to="/register" />} />
      
      {/* Authentication Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage setIsRegistered={setIsRegistered} />} />

      {/* Protected Home Route - User must be registered */}
      <Route path="/home" element={isRegistered ? <HomePage /> : <Navigate to="/register" />} />

      {/* Public Routes for About, Contact, and Profile */}
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/profile" element={<ProfilePage />} />
    </Routes>
  );
}

export default App;
