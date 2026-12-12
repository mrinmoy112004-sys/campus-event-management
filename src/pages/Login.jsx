
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveUser } from "../utils/storage";

function Login() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("student");

  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    if (!name.trim()) return;

    saveUser({
      name: name.trim(),
      role: role
    });

    if (role === "admin") {
      navigate("/admin");
    } else {
      navigate("/dashboard");
    }

    window.location.reload();
  }

  return (
    <div className="login-container">

      <form className="login-card" onSubmit={handleLogin}>

        <h2>Welcome Back!</h2>

        <p>Sign in to CampusConnect</p>

        <label>Enter Your Name</label>

        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Select Account Type</label>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="student">Student</option>
          <option value="admin">Administrator</option>
        </select>

        <button type="submit" className="primary-button">
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;
