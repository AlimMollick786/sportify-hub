import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import EventList from "./pages/events/eventList"; // Ensure correct case-sensitive name
import EventDetails from "./pages/events/eventDetails"; // Ensure correct case-sensitive name

console.log(EventList, EventDetails); // Debugging line

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<EventList />} />
      <Route path="/events/:id" element={<EventDetails />} />
    </Routes>
  );
};

export default AppRoutes;
