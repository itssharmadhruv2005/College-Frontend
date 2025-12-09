import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("login");
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [form, setForm] = useState({ email: "", password: "" });
  const [eventName, setEventName] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (users.some((u) => u.email === form.email)) {
      alert("User already exists!");
    } else {
      setUsers([...users, form]);
      alert("Signup successful!");
      setPage("login");
      setForm({ email: "", password: "" });
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find(
      (u) => u.email === form.email && u.password === form.password
    );
    if (user) {
      setCurrentUser(user);
      setPage("event");
    } else {
      alert("Invalid credentials!");
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setPage("login");
  };

  const handleEventRegister = (e) => {
    e.preventDefault();
    if (!eventName.trim()) {
      alert("Enter event name!");
      return;
    }
    alert(`✅ Registered for event: ${eventName}`);
    setEventName("");
  };

  // ============ UI Rendering ============
  return (
    <div className="container">
      {page === "login" && (
        <div className="card">
          <h2>Login</h2>
          <form onSubmit={handleLogin}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <button type="submit">Login</button>
          </form>
          <p>
            Don’t have an account?{" "}
            <a href="#" onClick={() => setPage("signup")}>
              Sign up
            </a>
          </p>
        </div>
      )}

      {page === "signup" && (
        <div className="card">
          <h2>Sign Up</h2>
          <form onSubmit={handleSignup}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <button type="submit">Sign Up</button>
          </form>
          <p>
            Already have an account?{" "}
            <a href="#" onClick={() => setPage("login")}>
              Login
            </a>
          </p>
        </div>
      )}

      {page === "event" && (
        <div className="card">
          <h2>Welcome, {currentUser.email}</h2>
          <form onSubmit={handleEventRegister}>
            <input
              type="text"
              placeholder="Enter Event Name"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              required
            />
            <button type="submit">Register</button>
          </form>
          <button className="logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
