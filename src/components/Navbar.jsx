
import { Link, useNavigate } from "react-router-dom";
import { getUser, saveUser } from "../utils/storage";

function Navbar() {
  const user = getUser();
  const navigate = useNavigate();

  function logout() {
    saveUser(null);
    navigate("/");
    window.location.reload();
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Campus<span>Connect</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/events">All Events</Link>

        {user && (
          <Link to={user.role === "admin" ? "/admin" : "/dashboard"}>
            Dashboard
          </Link>
        )}

        {user?.role === "student" && (
          <Link to="/my-registrations">My Registrations</Link>
        )}

        {user ? (
          <button className="nav-button" onClick={logout}>
            Logout
          </button>
        ) : (
          <Link to="/login" className="nav-button">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
