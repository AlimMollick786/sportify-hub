import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import Cookies from "js-cookie"; // ✅ Import js-cookie for handling cookies
import "react-toastify/dist/ReactToastify.css";
import "bootstrap/dist/css/bootstrap.min.css";

const LoginPage = ({ setIsAuthenticated }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        credentials: "include", // ✅ Ensures cookies are included
      });

      const data = await response.json();
      setLoading(false);

      if (response.ok) {
        toast.success("Login successful!");

        // ✅ Store token & role in cookies (expires in 30 days)
        Cookies.set("token", data.token, { expires: 30 });
        Cookies.set("role", data.role, { expires: 30 });

        // ✅ Store user data in localStorage
        localStorage.setItem("user", JSON.stringify(data));
        localStorage.setItem("profilePic", data.profilePic || "");

        // ✅ Update authentication state
        setIsAuthenticated(true);

        // ✅ Redirect based on role
        setTimeout(() => {
          if (data.role === "Admin") {
            navigate("/admin-dashboard");
          } else if (data.role === "Player") {
            navigate("/player-dashboard");
          } else if (data.role === "Organizer") {
            navigate("/organizer-dashboard");
          } else {
            navigate("/");
          }
        }, 1000);
      } else {
        toast.error(data.message || "Invalid email or password");
      }
    } catch (error) {
      setLoading(false);
      toast.error("Error connecting to server");
      console.error("Login Error:", error);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="bg-white p-5 rounded-lg shadow-lg w-50">
        <h2 className="text-center fw-bold mb-4">Login</h2>

        <form onSubmit={handleSubmit} className="w-100">
          <div className="mb-3">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 mb-3" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Forgot Password & Register Link */}
        <div className="text-center">
          <p>
            <Link to="/forgot-password" className="text-danger">Forgot Password?</Link>
          </p>
          <p>
            Don't have an account? <Link to="/register" className="text-primary fw-bold">Register</Link>
          </p>
        </div>
      </div>

      {/* Toast Notification Container */}
      <ToastContainer />
    </div>
  );
};

export default LoginPage;
