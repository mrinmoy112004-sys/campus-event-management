
import { useState } from "react";
import EventCard from "../components/EventCard";
import { getEvents } from "../utils/storage";

function Events() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const events = getEvents();

  const filteredEvents = events.filter(event => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="section page-content">

      <h1>Explore All Events</h1>
      <p>Find events that match your interests.</p>

      <div className="filters">

        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Technology">Technology</option>
          <option value="Cultural">Cultural</option>
          <option value="Sports">Sports</option>
          <option value="Workshop">Workshop</option>
        </select>

      </div>

      <div className="event-grid">

        {filteredEvents.length > 0 ? (
          filteredEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))
        ) : (
          <p>No events found.</p>
        )}

      </div>

    </div>
  );
}

export default Events;
