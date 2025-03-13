import React, { useEffect, useState } from "react";
import { Container, Row, Col, Button, Form, Alert, Spinner } from "react-bootstrap";
import EventCard from "../components/EventCard.js";
import { fetchEvents, createEvent } from "../api/eventApi.js";

const EventsPage = () => {
  // States for events and loading
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // States for feedback messages
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // States for creating new events
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  // Retrieve token from localStorage (if needed)
  const token = localStorage.getItem("token");

  // Load events on component mount
  useEffect(() => {
    loadEvents();
  }, []);

  // Auto-dismiss alerts after 5 seconds
  useEffect(() => {
    if (errorMsg || successMsg) {
      const timer = setTimeout(() => {
        setErrorMsg(null);
        setSuccessMsg(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [errorMsg, successMsg]);

  // Helper function to fetch events
  const loadEvents = async () => {
    try {
      setLoading(true);
      setErrorMsg(null);
      const data = await fetchEvents(token);
      setEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error.message);
      setErrorMsg("Failed to load events.");
    } finally {
      setLoading(false);
    }
  };

  // Handle event creation form submission
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!token) {
      setErrorMsg("You must be logged in to create an event.");
      return;
    }
    try {
      setErrorMsg(null);
      setSuccessMsg(null);
      await createEvent({ title, date, location, description }, token);
      // Clear form fields
      setTitle("");
      setDate("");
      setLocation("");
      setDescription("");
      setShowForm(false);
      setSuccessMsg("Event created successfully!");
      // Reload events
      loadEvents();
    } catch (error) {
      console.error("Error creating event:", error.message);
      setErrorMsg("Error creating event. Please try again.");
    }
  };

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Upcoming Events</h2>
      
      {/* Feedback Alerts */}
      {errorMsg && <Alert variant="danger">{errorMsg}</Alert>}
      {successMsg && <Alert variant="success">{successMsg}</Alert>}

      {/* Button to toggle event creation form */}
      <Button variant="primary" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cancel" : "Create New Event"}
      </Button>

      {/* New event creation form */}
      {showForm && (
        <Form onSubmit={handleCreate} className="my-3">
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Location</Form.Label>
            <Form.Control
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </Form.Group>

          <Button type="submit" variant="success">
            Create Event
          </Button>
        </Form>
      )}

      {/* Display events or a loading spinner */}
      <Row className="mt-4">
        {loading ? (
          <Col className="d-flex justify-content-center">
            <Spinner animation="border" variant="primary" />
          </Col>
        ) : events.length > 0 ? (
          events.map((event) => (
            <Col key={event._id} md={4} className="mb-4">
              <EventCard event={event} />
            </Col>
          ))
        ) : (
          <Col>
            <p>No upcoming events found.</p>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default EventsPage;
