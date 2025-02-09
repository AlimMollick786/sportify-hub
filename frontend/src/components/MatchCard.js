import React from "react";
import { Link } from "react-router-dom";

const MatchCard = ({ match }) => {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">{match.team1} vs {match.team2}</h5>
        <h6 className="card-subtitle text-muted">{match.date}</h6>
        <p className="card-text">{match.location}</p>
        <Link to={`/matches/${match.id}`} className="btn btn-primary">View Details</Link>
      </div>
    </div>
  );
};

export default MatchCard;
 
