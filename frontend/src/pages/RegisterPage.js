import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "bootstrap/dist/css/bootstrap.min.css";
import defaultAvatar from "../assets/default-avatar.png"; // Default avatar

const RegisterPage = ({ setIsAuthenticated }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    sport: "",
    profilePic: "", // Stores base64 image data
  });

  const [preview, setPreview] = useState(defaultAvatar); // State for image preview
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Corrected FileReader for Profile Picture Upload
  const handleUploadPic = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result); // ✅ Update preview instantly
        setFormData((prev) => ({
          ...prev,
          profilePic: reader.result, // ✅ Convert image to Base64 for API upload
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // ✅ Handles Role Change - Show/Hide Sport Selection
  const handleRoleChange = (e) => {
    const selectedRole = e.target.value;
    setFormData({
      ...formData,
      role: selectedRole,
      sport: selectedRole === "Player" || selectedRole === "Organizer" ? formData.sport : "", // ✅ Reset sport if Admin
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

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
        localStorage.setItem("token", data.token);
        localStorage.setItem("profilePic", data.profilePic || defaultAvatar);
        setTimeout(() => {
          setIsAuthenticated(true);
          navigate("/");
        }, 2000);
      } else {
        toast.error(data.message || "Registration failed!");
      }
    } catch (error) {
      toast.error("Error connecting to server");
      console.error("Registration Error:", error);
    }
  };

  return (
    <div className="container mt-5">
      <div className="bg-white p-5 rounded-lg shadow-lg w-50 mx-auto">
        <h2 className="text-center fw-bold mb-4">Register</h2>

        {/* ✅ Profile Picture Upload */}
        <div className="text-center position-relative mb-3">
          <div className="mx-auto rounded-circle overflow-hidden border border-secondary" style={{ width: "100px", height: "100px" }}>
            <img src={preview} alt="Profile" className="img-fluid" />
          </div>
          <label className="d-block mt-2">
            <input type="file" className="d-none" accept="image/*" onChange={handleUploadPic} />
            <div className="small bg-secondary text-white py-1 px-2 rounded cursor-pointer d-inline-block">
              Upload Photo
            </div>
          </label>
        </div>

        <form onSubmit={handleSubmit} className="w-100">
          <div className="mb-3">
            <input type="text" name="name" placeholder="Full Name" className="form-control" value={formData.name} onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <input type="email" name="email" placeholder="Email Address" className="form-control" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <input type="password" name="password" placeholder="Password" className="form-control" value={formData.password} onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <input type="password" name="confirmPassword" placeholder="Confirm Password" className="form-control" value={formData.confirmPassword} onChange={handleChange} required />
          </div>

          {/* ✅ Role Selection */}
          <div className="mb-3">
            <select name="role" className="form-select" value={formData.role} onChange={handleRoleChange} required>
              <option value="">Select Role</option>
              <option value="Player">Player</option>
              <option value="Organizer">Organizer</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          {/* ✅ Sport Selection (Only for Player & Organizer) */}
          {formData.role === "Player" || formData.role === "Organizer" ? (
            <div className="mb-3">
              <select name="sport" className="form-select" value={formData.sport} onChange={handleChange} required>
                <option value="">Select Sport</option>
                <option value="Cricket">Cricket</option>
                <option value="Football">Football</option>
                <option value="Badminton">Badminton</option>
              </select>
            </div>
          ) : null}

          <button type="submit" className="btn btn-primary w-100 mb-3">
            Register
          </button>
        </form>

        <div className="text-center">
          <p>Already have an account? <Link to="/login" className="text-primary fw-bold">Login</Link></p>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default RegisterPage;
