import { Navigate, Outlet } from "react-router-dom";
import Cookies from "js-cookie";

// ProtectedRoute Component
const ProtectedRoute = ({ allowedRoles }) => {
  // Get user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  // Check if user exists and has the correct role
  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
