import React from "react";

const EventCard = ({ event }) => {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">{event.title}</h5>
        <h6 className="card-subtitle text-muted">{event.date}</h6>
        <p className="card-text">{event.description}</p>
        <p className="text-muted">{event.location}</p>
      </div>
    </div>
  );
};

export default EventCard;
 
