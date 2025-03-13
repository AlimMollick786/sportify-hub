import React from "react";
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const EventCard = ({ event }) => {
  return (
    <Card className="shadow-sm rounded border-0 overflow-hidden">
      <Card.Img variant="top" src={event.image || "/default-event.jpg"} />
      <Card.Body>
        <Card.Title>{event.title}</Card.Title>
        <Card.Text>
          📅 {event.date} <br />
          📍 {event.location}
        </Card.Text>
        <Button as={Link} to={`/events/${event._id}`} variant="primary">
          View Details
        </Button>
      </Card.Body>
    </Card>
  );
};

export default EventCard;
