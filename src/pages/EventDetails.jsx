
import { useParams, useNavigate } from "react-router-dom";
import {
  getEvents,
  getRegistrations,
  saveRegistrations,
  getUser
} from "../utils/storage";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const event = getEvents().find(e => e.id === id);
  const user = getUser();

  if (!event) {
    return <h2 className="page-content">Event not found.</h2>;
  }

  function registerEvent() {
    if (!user) {
      navigate("/login");
      return;
    }

    if (user.role !== "student") {
      alert("Only students can register.");
      return;
    }

    const registrations = getRegistrations();

    const alreadyRegistered = registrations.some(
      r => r.eventId === id && r.student === user.name
    );

    if (alreadyRegistered) {
      alert("You have already registered!");
      return;
    }

    registrations.push({
      id: Date.now().toString(),
      eventId: id,
      student: user.name
    });

    saveRegistrations(registrations);

    alert("Registration successful!");

    navigate("/my-registrations");
  }

  return (
    <div className="detail-container">

      <div className="detail-card">

        <span className="category">{event.category}</span>

        <h1>{event.title}</h1>

        <p>{event.description}</p>

        <hr />

        <h3>Event Information</h3>

        <p>📅 Date: {event.date}</p>
        <p>⏰ Time: {event.time}</p>
        <p>📍 Venue: {event.venue}</p>
        <p>👤 Organizer: {event.organizer}</p>

        <button
          className="primary-button"
          onClick={registerEvent}
        >
          Register for Event
        </button>

      </div>

    </div>
  );
}

export default EventDetails;
