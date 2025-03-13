import Event from "../models/Event.js";

// GET all events
export const getEvents = async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (error) {
    console.error("Error fetching events:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET event by ID
export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (error) {
    console.error("Error fetching event by ID:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// CREATE a new event
export const createEvent = async (req, res) => {
  try {
    const { title, date, location, description } = req.body;

    // Ensure the user is authenticated
    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "Unauthorized: User not logged in" });
    }

    // Convert the date string to a Date object (if needed)
    const eventDate = new Date(date);

    // Use req.user._id instead of req.user.id
    const newEvent = new Event({
      title,
      date: eventDate,
      location,
      description,
      createdBy: req.user._id,
    });

    await newEvent.save();
    res.status(201).json(newEvent);
  } catch (error) {
    console.error("Error creating event:", error);
    res.status(500).json({ message: error.message || "Error creating event" });
  }
};

// UPDATE an event
export const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    const { title, date, location, description } = req.body;
    event.title = title ?? event.title;
    event.date = date ? new Date(date) : event.date;
    event.location = location ?? event.location;
    event.description = description ?? event.description;

    await event.save();
    res.json(event);
  } catch (error) {
    console.error("Error updating event:", error);
    res.status(500).json({ message: error.message || "Error updating event" });
  }
};

// DELETE an event
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    await event.deleteOne();
    res.json({ message: "Event deleted successfully" });
  } catch (error) {
    console.error("Error deleting event:", error);
    res.status(500).json({ message: error.message || "Error deleting event" });
  }
};
