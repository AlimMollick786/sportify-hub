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
    role: "Player",
    sports: [], // Multiple sports for Player
    sport: "", // Single sport for Organizer
    profilePic: "",
  });
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle file upload for profile picture
  const handleUploadPic = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result); // Show preview
        setFormData((prev) => ({ ...prev, profilePic: reader.result })); // Store base64
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle role change
  const handleRoleChange = (e) => {
    const selectedRole = e.target.value;
    setFormData((prev) => ({
      ...prev,
      role: selectedRole,
      sports: selectedRole === "Player" ? prev.sports : [],
      sport: selectedRole === "Organizer" ? prev.sport : "",
    }));
  };

  // Handle sport selection
  const handleSportChange = (e) => {
    if (formData.role === "Player") {
      const selectedOptions = Array.from(e.target.selectedOptions, (option) => option.value);
      setFormData((prev) => ({ ...prev, sports: selectedOptions }));
    } else {
      setFormData((prev) => ({ ...prev, sport: e.target.value }));
    }
  };

  // Handle form submission with validation
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
  
    // Email validation using a basic regex pattern
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address.");
      setLoading(false);
      return;
    }
  
    // Password validation:
    // - At least 6 characters
    // - No spaces allowed
    // - Must include at least one number
    const passwordRegex = /^(?=.*\d)(?!.*\s).{6,}$/;
    if (!passwordRegex.test(formData.password)) {
      toast.error("Password must be at least 6 characters, contain at least one number, and have no spaces.");
      setLoading(false);
      return;
    }
  
    // Build the payload
    const payload = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role,
      profilePic: formData.profilePic,
    };
  
    if (formData.role === "Player") {
      payload.sports = formData.sports.length ? formData.sports : ["Cricket"]; // Default sport if none selected
    } else if (formData.role === "Organizer") {
      if (!formData.sport) {
        toast.error("Please select a sport for the Organizer!");
        setLoading(false);
        return;
      }
      payload.sport = formData.sport;
    }
  
    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
  
      const data = await response.json();
      setLoading(false);
  
      if (response.ok) {
        toast.success("Registration successful!");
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

        {/* Image Upload Input */}
        <div className="mb-3">
          <input type="file" accept="image/*" className="form-control" onChange={handleUploadPic} />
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
              placeholder="Password (min 6 characters, no spaces, include a number)"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Role Selection */}
          <div className="mb-3">
            <select name="role" className="form-select" value={formData.role} onChange={handleRoleChange} required>
              <option value="Player">Player</option>
              <option value="Organizer">Organizer</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          {/* Sport Selection */}
          {formData.role === "Player" && (
            <div className="mb-3">
              <select name="sports" className="form-select" multiple value={formData.sports} onChange={handleSportChange} required>
                <option value="Cricket">Cricket</option>
                <option value="Football">Football</option>
                <option value="Badminton">Badminton</option>
                <option value="Tennis">Tennis</option>
              </select>
              <small className="text-muted">Hold Ctrl (Windows) or Cmd (Mac) to select multiple sports.</small>
            </div>
          )}

          {formData.role === "Organizer" && (
            <div className="mb-3">
              <select name="sport" className="form-select" value={formData.sport} onChange={handleSportChange} required>
                <option value="">Select Sport</option>
                <option value="Cricket">Cricket</option>
                <option value="Football">Football</option>
                <option value="Badminton">Badminton</option>
                <option value="Tennis">Tennis</option>
              </select>
            </div>
          )}

          {/* Submit Button */}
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
