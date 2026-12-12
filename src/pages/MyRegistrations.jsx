
import { Navigate } from "react-router-dom";
import {
  getUser,
  getEvents,
  getRegistrations,
  saveRegistrations
} from "../utils/storage";

function MyRegistrations() {
  const user = getUser();

  if (!user) {
    return <Navigate to="/login" />;
  }

  const registrations = getRegistrations().filter(
    r => r.student === user.name
  );

  const events = getEvents();

  function cancelRegistration(id) {
    if (!window.confirm("Cancel this registration?")) return;

    const updated = getRegistrations().filter(
      r => r.id !== id
    );

    saveRegistrations(updated);

    window.location.reload();
  }

  return (
    <div className="section page-content">

      <h1>My Registrations</h1>

      <p>Manage your registered campus events.</p>

      {registrations.length === 0 ? (
        <p className="empty-message">
          You haven't registered for any events yet.
        </p>
      ) : (
        <div className="registration-list">

          {registrations.map(registration => {

            const event = events.find(
              e => e.id === registration.eventId
            );

            if (!event) return null;

            return (
              <div className="registration-item" key={registration.id}>

                <div>
                  <h3>{event.title}</h3>
                  <p>📅 {event.date}</p>
                  <p>📍 {event.venue}</p>
                  <span className="status">Registered</span>
                </div>

                <button
                  className="delete-button"
                  onClick={() => cancelRegistration(registration.id)}
                >
                  Cancel
                </button>

              </div>
            );
          })}

        </div>
      )}

    </div>
  );
}

export default MyRegistrations;
