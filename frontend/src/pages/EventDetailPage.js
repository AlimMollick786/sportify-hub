// pages/EventDetailPage.js
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchEventById } from "../api/eventApi.js";
import { Container, Spinner, Alert } from "react-bootstrap";

const EventDetailPage = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const data = await fetchEventById(id);
        setEvent(data);
      } catch (error) {
        setErrorMsg("Error fetching event details.");
      } finally {
        setLoading(false);
      }
    };

    loadEvent();
  }, [id]);

  if (loading)
    return (
      <Container className="text-center mt-4">
        <Spinner animation="border" variant="primary" />
      </Container>
    );

  if (errorMsg)
    return (
      <Container className="mt-4">
        <Alert variant="danger">{errorMsg}</Alert>
      </Container>
    );

  return (
    <Container className="mt-4">
      <h2>{event.title}</h2>
      <p>
        <strong>Date:</strong> {new Date(event.date).toLocaleDateString()}
      </p>
      <p>
        <strong>Location:</strong> {event.location}
      </p>
      <p>{event.description}</p>
    </Container>
  );
};

export default EventDetailPage;
