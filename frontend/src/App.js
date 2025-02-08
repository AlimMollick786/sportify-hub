import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

function App() {
  const [isRegistered, setIsRegistered] = useState(() => {
    return localStorage.getItem("isRegistered") === "true";
  });

  useEffect(() => {
    localStorage.setItem("isRegistered", isRegistered);
  }, [isRegistered]);

  return (
    <Routes>
      {/* Redirect to Register/Login as default */}
      <Route path="/" element={<Navigate to="/register" />} />
      
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage setIsRegistered={setIsRegistered} />} />

      {/* Protect the Home route - redirect if not registered */}
      <Route path="/home" element={isRegistered ? <HomePage /> : <Navigate to="/register" />} />
    </Routes>
  );
}

export default App;
