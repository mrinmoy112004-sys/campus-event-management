
import { Link } from "react-router-dom";
import EventCard from "../components/EventCard";
import { getEvents } from "../utils/storage";

function Home() {
  const events = getEvents().slice(0, 3);

  return (
    <div>

      <section className="hero">
        <div className="hero-content">

          <span className="tag">CAMPUS LIFE STARTS HERE</span>

          <h1>
            Discover Events.<br />
            Create Memories.
          </h1>

          <p>
            Explore exciting college events, register for
            your favourites and stay connected with your
            campus community.
          </p>

          <Link to="/events" className="primary-button">
            Explore Events →
          </Link>

        </div>
      </section>

      <section className="section">

        <div className="section-heading">
          <div>
            <h2>Upcoming Events</h2>
            <p>Discover what's happening on your campus.</p>
          </div>

          <Link to="/events">View All →</Link>
        </div>

        <div className="event-grid">
          {events.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

      </section>

      <section className="features">
        <div>
          <h3>🎯 Discover</h3>
          <p>Find exciting events happening around campus.</p>
        </div>

        <div>
          <h3>📝 Register</h3>
          <p>Register for events with just a few clicks.</p>
        </div>

        <div>
          <h3>📊 Track</h3>
          <p>Manage all your registrations in one place.</p>
        </div>
      </section>

    </div>
  );
}

export default Home;
