const API_BASE_URL = "http://localhost:5000/api/events";

// Helper function to build headers (without Authorization header)
const getHeaders = (includeJson = true) => {
  const headers = {};
  if (includeJson) headers["Content-Type"] = "application/json";
  return headers;
};

export const fetchEvents = async () => {
  const response = await fetch(API_BASE_URL, {
    method: "GET",
    credentials: "include", // send cookies with request
    headers: getHeaders(),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to fetch events: ${errorText}`);
  }
  return await response.json();
};

export const fetchEventById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: "GET",
    credentials: "include",
    headers: getHeaders(),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to fetch event by ID: ${errorText}`);
  }
  return await response.json();
};

export const createEvent = async (eventData) => {
  const response = await fetch(API_BASE_URL, {
    method: "POST",
    credentials: "include",
    headers: getHeaders(),
    body: JSON.stringify(eventData),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to create event: ${errorText}`);
  }
  return await response.json();
};

export const updateEvent = async (id, eventData) => {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: getHeaders(),
    body: JSON.stringify(eventData),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to update event: ${errorText}`);
  }
  return await response.json();
};

export const deleteEvent = async (id) => {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: "DELETE",
    credentials: "include",
    headers: getHeaders(false),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to delete event: ${errorText}`);
  }
  return { message: "Event deleted successfully" };
};
