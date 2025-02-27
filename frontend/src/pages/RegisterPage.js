import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "bootstrap/dist/css/bootstrap.min.css";

const RegisterPage = ({ setIsAuthenticated }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Player",       // default role
    sport: "",            // Only used if role is Player or Organizer
    profilePic: "",       // Base64 image data
  });
  const [preview, setPreview] = useState(null); // for image preview
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Handle form field changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle file upload for profile picture
  const handleUploadPic = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result); // show preview
        setFormData((prev) => ({ ...prev, profilePic: reader.result })); // store base64
      };
      reader.readAsDataURL(file);
    }
  };

  // Conditionally reset or keep the sport field
  const handleRoleChange = (e) => {
    const selectedRole = e.target.value;
    setFormData((prev) => ({
      ...prev,
      role: selectedRole,
      // Only keep sport if role is Player or Organizer
      sport: selectedRole === "Player" || selectedRole === "Organizer" ? prev.sport : "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // For example, if the role is Admin, we clear the sport field
    // but we've already done that in handleRoleChange.

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData), // includes profilePic as Base64
      });

      const data = await response.json();
      setLoading(false);

      if (response.ok) {
        toast.success("Registration successful!");
        // After successful registration, go to login
        navigate("/login");
      } else {
        toast.error(data.message || "Registration failed");
      }
    } catch (error) {
      setLoading(false);
      toast.error("Server error");
      console.error("Registration Error:", error);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="bg-white p-5 rounded shadow w-50">
        <h2 className="text-center mb-4">Register</h2>

        {/* Profile Picture Preview */}
        <div className="text-center mb-3">
          {preview ? (
            <img
              src={preview}
              alt="Profile Preview"
              style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "50%" }}
            />
          ) : (
            <div
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                backgroundColor: "#ccc",
                margin: "0 auto",
              }}
            />
          )}
        </div>

        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="mb-3">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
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

          {/* Password */}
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

          {/* Role Selection */}
          <div className="mb-3">
            <select
              name="role"
              className="form-select"
              value={formData.role}
              onChange={handleRoleChange}
              required
            >
              <option value="Player">Player</option>
              <option value="Organizer">Organizer</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          {/* Sport Selection (only if Player or Organizer) */}
          {(formData.role === "Player" || formData.role === "Organizer") && (
            <div className="mb-3">
              <select
                name="sport"
                className="form-select"
                value={formData.sport}
                onChange={handleChange}
                required
              >
                <option value="">Select Sport</option>
                <option value="Cricket">Cricket</option>
                <option value="Football">Football</option>
                <option value="Badminton">Badminton</option>
                <option value="Tennis">Tennis</option>
              </select>
            </div>
          )}

          {/* Profile Picture Upload */}
          <div className="mb-3">
            <label className="form-label">Profile Picture (optional)</label>
            <input
              type="file"
              accept="image/*"
              className="form-control"
              onChange={handleUploadPic}
            />
          </div>

          <button type="submit" className="btn btn-success w-100" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="text-center mt-3">
          Already have an account? <Link to="/login">Login</Link>
        </p>
        <ToastContainer />
      </div>
    </div>
  );
};

export default RegisterPage;
