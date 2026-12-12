
import { useState } from "react";
import { Navigate } from "react-router-dom";
import {
  getUser,
  getEvents,
  saveEvents,
  getRegistrations
} from "../utils/storage";

function Admin() {
  const user = getUser();

  const [events, setEvents] = useState(getEvents());

  const [form, setForm] = useState({
    title: "",
    category: "Technology",
    date: "",
    time: "",
    venue: "",
    description: "",
    organizer: "College Administration"
  });

  const [editId, setEditId] = useState(null);

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/dashboard" />;
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    let updated;

    if (editId) {
      updated = events.map(event =>
        event.id === editId
          ? { ...form, id: editId }
          : event
      );
    } else {
      updated = [
        ...events,
        { ...form, id: Date.now().toString() }
      ];
    }

    setEvents(updated);
    saveEvents(updated);

    setForm({
      title: "",
      category: "Technology",
      date: "",
      time: "",
      venue: "",
      description: "",
      organizer: "College Administration"
    });

    setEditId(null);
  }

  function editEvent(event) {
    setForm(event);
    setEditId(event.id);
  }

  function deleteEvent(id) {
    if (!window.confirm("Delete this event?")) return;

    const updated = events.filter(
      event => event.id !== id
    );

    setEvents(updated);
    saveEvents(updated);
  }

  return (
    <div className="section page-content">

      <h1>Admin Dashboard</h1>

      <p>Manage your college events.</p>

      <div className="dashboard-grid">

        <div className="stat-card">
          <h3>{events.length}</h3>
          <p>Total Events</p>
        </div>

        <div className="stat-card">
          <h3>{getRegistrations().length}</h3>
          <p>Total Registrations</p>
        </div>

      </div>

      <div className="admin-container">

        <form className="admin-form" onSubmit={handleSubmit}>

          <h2>{editId ? "Edit Event" : "Add New Event"}</h2>

          <input
            name="title"
            placeholder="Event Title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option>Technology</option>
            <option>Cultural</option>
            <option>Sports</option>
            <option>Workshop</option>
          </select>

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />

          <input
            name="time"
            placeholder="Event Time"
            value={form.time}
            onChange={handleChange}
            required
          />

          <input
            name="venue"
            placeholder="Event Venue"
            value={form.venue}
            onChange={handleChange}
            required
          />

          <input
            name="organizer"
            placeholder="Organizer"
            value={form.organizer}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Event Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <button className="primary-button">
            {editId ? "Update Event" : "Add Event"}
          </button>

          {editId && (
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                setEditId(null);
                setForm({
                  title: "",
                  category: "Technology",
                  date: "",
                  time: "",
                  venue: "",
                  description: "",
                  organizer: "College Administration"
                });
              }}
            >
              Cancel Edit
            </button>
          )}

        </form>

        <div className="admin-event-list">

          <h2>Manage Events</h2>

          {events.map(event => (
            <div className="admin-event" key={event.id}>

              <div>
                <h3>{event.title}</h3>
                <p>{event.date} · {event.category}</p>
              </div>

              <div className="admin-actions">

                <button onClick={() => editEvent(event)}>
                  Edit
                </button>

                <button onClick={() => deleteEvent(event.id)}>
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Admin;
