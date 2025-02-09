import React from "react";
import { useParams } from "react-router-dom";

const MatchDetailPage = () => {
  const { id } = useParams();
  
  const match = {
    id,
    team1: "Team A",
    team2: "Team B",
    date: "Feb 20, 2025",
    location: "Stadium 1",
    score: "2 - 1",
    highlights: "Exciting match with a last-minute goal!",
  };

  return (
    <div className="container mt-4">
      <h2>Match Details</h2>
      <p><strong>Teams:</strong> {match.team1} vs {match.team2}</p>
      <p><strong>Date:</strong> {match.date}</p>
      <p><strong>Location:</strong> {match.location}</p>
      <p><strong>Score:</strong> {match.score}</p>
      <p><strong>Highlights:</strong> {match.highlights}</p>
    </div>
  );
};

export default MatchDetailPage;
