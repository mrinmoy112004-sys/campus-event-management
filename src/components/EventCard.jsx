
import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <div className="event-card">

      <span className="category">
        {event.category}
      </span>

      <h3>{event.title}</h3>

      <p>{event.description}</p>

      <div className="event-info">
        <span>📅 {event.date}</span>
        <span>⏰ {event.time}</span>
        <span>📍 {event.venue}</span>
      </div>

      <Link
        to={`/events/${event.id}`}
        className="details-button"
      >
        View Details →
      </Link>

    </div>
  );
}

export default EventCard;
