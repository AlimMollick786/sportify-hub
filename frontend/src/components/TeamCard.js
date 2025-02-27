import React from "react";

const TeamCard = ({ team }) => {
  return (
    <div className="card shadow-sm p-3 mb-4">
      <h5 className="card-title">{team.teamName}</h5>
      <p className="card-text">Sport: {team.sport}</p>
      <p className="card-text">Members: {team.players.length}</p>
    </div>
  );
};

export default TeamCard;
