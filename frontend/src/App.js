import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import Cookies from "js-cookie"; // ✅ Import js-cookie to check auth state

function App() {
  const [isRegistered, setIsRegistered] = useState(() => !!Cookies.get("token")); // ✅ Check token from cookies

  useEffect(() => {
    setIsRegistered(!!Cookies.get("token"));
  }, []);

  return (
    <Routes>
      <Route path="/" element={isRegistered ? <HomePage /> : <Navigate to="/login" />} />
      <Route path="/login" element={<LoginPage setIsRegistered={setIsRegistered} />} />
      <Route path="/register" element={<RegisterPage setIsRegistered={setIsRegistered} />} />
      <Route path="/profile" element={isRegistered ? <ProfilePage /> : <Navigate to="/login" />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
    </Routes>
  );
}

export default App;
