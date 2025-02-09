import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";
import MatchListPage from "./pages/Matches/MatchListPage";
import EventPage from "./pages/Events/EventDetailPage"; // Import EventPage

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />} />

      <Route
        path="/dashboard"
        element={
          <DashboardLayout>
            <DashboardPage />
          </DashboardLayout>
        }
      />
      <Route
        path="/matches"
        element={
          <DashboardLayout>
            <MatchListPage />
          </DashboardLayout>
        }
      />
      <Route
        path="/events"
        element={
          <DashboardLayout>
            <EventPage />
          </DashboardLayout>
        }
      />
    </Routes>
  );
}

export default App;
