import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import defaultAvatar from "../assets/default-avatar.png";

const HomePage = () => {
  const navigate = useNavigate();
  const [profilePic, setProfilePic] = useState(localStorage.getItem("profilePic") || defaultAvatar);

  useEffect(() => {
    const fetchProfilePic = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const response = await fetch("http://localhost:5000/api/auth/profile", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        if (response.ok && data.profilePic) {
          setProfilePic(data.profilePic);
          localStorage.setItem("profilePic", data.profilePic);
        }
      } catch (error) {
        console.error("Error fetching profile picture:", error);
      }
    };

    if (!localStorage.getItem("profilePic")) {
      fetchProfilePic();
    }
  }, []);

  const goToDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <div className="container text-center mt-5">
      <h1>Welcome to SportifyHub!</h1>
      <p className="mt-3 text-muted">You have successfully registered.</p>
      <button className="btn btn-success mt-3" onClick={goToDashboard}>
        Go to Dashboard
      </button>
    </div>
  );
};

export default HomePage;
