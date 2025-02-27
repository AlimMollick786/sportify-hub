import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.clear(); // ✅ Clear all user-related data
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Sportify Hub</Link>

        {/* ✅ Show user role if logged in */}
        {user && (
          <span className="navbar-text text-light me-3">
            Role: <strong>{user.role}</strong>
          </span>
        )}

        <div className="ms-auto">
          {token ? (
            <>
              <Link className="btn btn-primary me-2" to="/dashboard">Dashboard</Link>
              <Link className="btn btn-warning me-2" to="/teams">Teams</Link>
              <Link className="btn btn-info me-2" to="/matches">Matches</Link> {/* ✅ Added Matches Page */}
              <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link className="btn btn-success me-2" to="/login">Login</Link>
              <Link className="btn btn-info" to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
