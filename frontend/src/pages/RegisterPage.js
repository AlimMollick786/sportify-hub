import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "bootstrap/dist/css/bootstrap.min.css";
import defaultAvatar from "../assets/default-avatar.png"; // Default avatar

const RegisterPage = ({ setIsRegistered }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    sport: "",
    profilePic: "",
  });

  const [preview, setPreview] = useState(defaultAvatar);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUploadPic = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
        setFormData((prev) => ({
          ...prev,
          profilePic: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRoleChange = (e) => {
    const selectedRole = e.target.value;
    setFormData({
      ...formData,
      role: selectedRole,
      sport: selectedRole === "Admin" ? "" : formData.sport,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
          sport: formData.role === "Admin" ? "" : formData.sport,
          profilePic: formData.profilePic,
        }),
      });

      const data = await response.json();
      setLoading(false);

      if (response.ok) {
        toast.success("Registration successful!");
        localStorage.setItem("token", data.token);
        localStorage.setItem("profilePic", data.profilePic || defaultAvatar);
        localStorage.setItem("role", formData.role); // ✅ Store user role

        setTimeout(() => {
          setIsRegistered(true);

          // ✅ Redirect user based on role
          if (formData.role === "Admin") {
            navigate("/admin/dashboard");
          } else if (formData.role === "Organizer") {
            navigate("/organizer/dashboard");
          } else {
            navigate("/player/dashboard");
          }
        }, 2000);
      } else {
        toast.error(data.message || "Registration failed!");
      }
    } catch (error) {
      setLoading(false);
      toast.error("Error connecting to server");
      console.error("Registration Error:", error);
    }
  };

  return (
    <div className="container mt-5">
      <div className="bg-white p-5 rounded-lg shadow-lg w-50 mx-auto">
        <h2 className="text-center fw-bold mb-4">Register</h2>

        {/* Profile Picture Upload */}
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

          {/* Role Selection */}
          <div className="mb-3">
            <select name="role" className="form-select" value={formData.role} onChange={handleRoleChange} required>
              <option value="">Select Role</option>
              <option value="Player">Player</option>
              <option value="Organizer">Organizer</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          {/* Sport Selection (Only for Player & Organizer) */}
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

          <button type="submit" className="btn btn-primary w-100 mb-3" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <div className="text-center">
          <p>
            Already have an account? <Link to="/login" className="text-primary fw-bold">Login</Link>
          </p>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default RegisterPage;
