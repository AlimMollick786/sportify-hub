import React from "react";
import EventCard from "../../components/EventCard";

const EventDetailPage = () => {
  const event = {
    id: 1,
    title: "Football Tournament 2025",
    date: "March 15, 2025",
    location: "Sports Arena, NY",
    description: "A high-intensity football tournament with top teams competing.",
  };

  return (
    <div className="container mt-4">
      <h2>Event Details</h2>
      <EventCard event={event} />
    </div>
  );
};

export default EventDetailPage;
