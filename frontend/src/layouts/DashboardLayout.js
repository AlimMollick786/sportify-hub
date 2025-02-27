import React from "react";
import DashboardNavigation from "../components/DashboardNavigation";
import { Outlet } from "react-router-dom"; // If using nested routes

const DashboardLayout = ({ children }) => {
  return (
    <div>
      <DashboardNavigation />
      <div className="container mt-4">{children || <Outlet />}</div>
    </div>
  );
};

export default DashboardLayout;
