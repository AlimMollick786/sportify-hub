import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "bootstrap/dist/css/bootstrap.min.css";
import defaultProfilePic from "../assets/download.png"; // Default profile picture

const RegisterPage = ({ setIsRegistered }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    sport: "", // New field for sport selection
    profilePic: "",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "role" ? { sport: "" } : {}), // Reset sport if role changes
    }));
  };

  const handleUploadPic = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          profilePic: reader.result, // Convert image to Base64
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.password.trim() || formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    if (!formData.role) newErrors.role = "Role selection is required";
    if ((formData.role === "Player" || formData.role === "Organizer") && !formData.sport)
      newErrors.sport = "Sport selection is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      try {
        const response = await fetch("http://localhost:5000/api/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (response.ok) {
          toast.success("Registration successful!");
          console.log("User registered:", data);

          setIsRegistered(true);
          localStorage.setItem("isRegistered", "true");

          setTimeout(() => {
            navigate("/home");
          }, 2000);
        } else {
          toast.error(data.message || "Registration failed!");
        }
      } catch (error) {
        toast.error("Error connecting to server");
        console.error("Registration Error:", error);
      }
    }
  };

  return (
    <div className="container mt-5">
      <div className="bg-white p-5 rounded-lg shadow-lg w-50 mx-auto">
        <h2 className="text-center fw-bold mb-4">Register</h2>

        {/* Profile Picture Upload Section */}
        <div className="text-center position-relative mb-3">
          <div
            className="mx-auto rounded-circle overflow-hidden border border-secondary"
            style={{ width: "100px", height: "100px" }}
          >
            <img src={formData.profilePic || defaultProfilePic} alt="Profile" className="img-fluid" />
          </div>
          <form>
            <label>
              <div className="small bg-secondary text-white py-1 px-2 rounded cursor-pointer d-inline-block mt-2">
                Upload Photo
              </div>
              <input type="file" className="d-none" onChange={handleUploadPic} />
            </label>
          </form>
        </div>

        <form onSubmit={handleSubmit} className="w-100">
          <div className="mb-3">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <p className="text-danger small">{errors.name}</p>}
          </div>

          <div className="mb-3">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="text-danger small">{errors.email}</p>}
          </div>

          <div className="mb-3">
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <p className="text-danger small">{errors.password}</p>}
          </div>

          <div className="mb-3">
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              className="form-control"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && <p className="text-danger small">{errors.confirmPassword}</p>}
          </div>

          {/* Role Dropdown */}
          <div className="mb-3">
            <select name="role" className="form-select" value={formData.role} onChange={handleChange}>
              <option value="">Select Role</option>
              <option value="Player">Player</option>
              <option value="Organizer">Organizer</option>
              <option value="Admin">Admin</option>
            </select>
            {errors.role && <p className="text-danger small">{errors.role}</p>}
          </div>

          {/* Sport Dropdown (Visible only if role is Player or Organizer) */}
          {(formData.role === "Player" || formData.role === "Organizer") && (
            <div className="mb-3">
              <select name="sport" className="form-select" value={formData.sport} onChange={handleChange}>
                <option value="">Select Sport</option>
                <option value="Cricket">Cricket</option>
                <option value="Football">Football</option>
                <option value="Badminton">Badminton</option>
              </select>
              {errors.sport && <p className="text-danger small">{errors.sport}</p>}
            </div>
          )}

          <button type="submit" className="btn btn-primary w-100 mb-3">
            Register
          </button>
        </form>

        <div className="text-center">
          <p>
            Already have an account?{" "}
            <Link to="/login" className="text-primary fw-bold">
              Login
            </Link>
          </p>
        </div>
      </div>

      {/* ToastContainer for displaying toasts */}
      <ToastContainer />
    </div>
  );
};

export default RegisterPage;
