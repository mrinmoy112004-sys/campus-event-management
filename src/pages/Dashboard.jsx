
import { Link, Navigate } from "react-router-dom";
import {
  getUser,
  getEvents,
  getRegistrations
} from "../utils/storage";

function Dashboard() {
  const user = getUser();

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role === "admin") {
    return <Navigate to="/admin" />;
  }

  const registrations = getRegistrations().filter(
    r => r.student === user.name
  );

  return (
    <div className="section page-content">

      <h1>Student Dashboard</h1>

      <p>Welcome back, {user.name}!</p>

      <div className="dashboard-grid">

        <div className="stat-card">
          <h3>{getEvents().length}</h3>
          <p>Available Events</p>
        </div>

        <div className="stat-card">
          <h3>{registrations.length}</h3>
          <p>My Registrations</p>
        </div>

      </div>

      <div className="dashboard-actions">

        <Link to="/events" className="primary-button">
          Explore Events
        </Link>

        <Link to="/my-registrations" className="secondary-button">
          My Registrations
        </Link>

      </div>

    </div>
  );
}

export default Dashboard;
