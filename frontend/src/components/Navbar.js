import { Navbar, Nav, Button, Container } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";

const CustomNavbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = token ? JSON.parse(localStorage.getItem("user")) : null;

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      /* Navbar Styling */
      .custom-navbar {
        padding: 15px 20px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        background-color: #343a40;
      }

      .custom-navbar .navbar-brand {
        font-size: 22px;
        font-weight: bold;
        color: #fff;
        transition: color 0.3s ease;
      }

      .custom-navbar .navbar-brand:hover {
        color: #f8d210;
      }

      /* Role Display */
      .navbar-text {
        font-size: 16px;
        background: rgba(255, 255, 255, 0.1);
        padding: 5px 10px;
        border-radius: 5px;
        color: #fff;
        margin-right: 15px;
      }

      /* Navbar Buttons */
      .custom-navbar .btn {
        font-size: 16px;
        padding: 8px 15px;
        border-radius: 5px;
        transition: background-color 0.3s ease, transform 0.2s ease;
      }

      .custom-navbar .btn:hover {
        transform: scale(1.05);
      }

      /* Button Colors */
      :root {
        --primary: #007bff;
        --primary-dark: #0056b3;
        --warning: #ffc107;
        --warning-dark: #d39e00;
        --info: #17a2b8;
        --info-dark: #117a8b;
        --danger: #dc3545;
        --danger-dark: #a71d2a;
        --success: #28a745;
        --success-dark: #1e7e34;
      }

      .btn-primary {
        background-color: var(--primary);
        border-color: var(--primary);
      }

      .btn-primary:hover {
        background-color: var(--primary-dark);
      }

      .btn-warning {
        background-color: var(--warning);
        border-color: var(--warning);
      }

      .btn-warning:hover {
        background-color: var(--warning-dark);
      }

      .btn-info {
        background-color: var(--info);
        border-color: var(--info);
      }

      .btn-info:hover {
        background-color: var(--info-dark);
      }

      .btn-danger {
        background-color: var(--danger);
        border-color: var(--danger);
      }

      .btn-danger:hover {
        background-color: var(--danger-dark);
      }

      .btn-success {
        background-color: var(--success);
        border-color: var(--success);
      }

      .btn-success:hover {
        background-color: var(--success-dark);
      }

      /* Responsive Adjustments */
      @media (max-width: 992px) {
        .custom-navbar .btn {
          width: 100%;
          margin-bottom: 5px;
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <Navbar expand="lg" className="custom-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/">
          Sportify Hub
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            {user && (
              <span className="navbar-text">
                Role: <strong>{user.role}</strong>
              </span>
            )}
            {token ? (
              <>
                <Button as={Link} to="/dashboard" variant="primary" className="me-2">
                  Dashboard
                </Button>
                <Button as={Link} to="/teams" variant="warning" className="me-2">
                  Teams
                </Button>
                <Button as={Link} to="/matches" variant="info" className="me-2">
                  Matches
                </Button>
                <Button as={Link} to="/events" variant="success" className="me-2">
                  Events
                </Button>
                <Button variant="danger" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button as={Link} to="/login" variant="success" className="me-2">
                  Login
                </Button>
                <Button as={Link} to="/register" variant="info">
                  Register
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default CustomNavbar;
