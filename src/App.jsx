
import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

// Lazy loading of pages
const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Events = lazy(() => import("./pages/Events"));
const EventDetails = lazy(() => import("./pages/EventDetails"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const MyRegistrations = lazy(() => import("./pages/MyRegistrations"));
const Admin = lazy(() => import("./pages/Admin"));

function App() {
  return (
    <>
      <Navbar />

      <Suspense fallback={<h3 className="loading">Loading page...</h3>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/my-registrations" element={<MyRegistrations />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Suspense>

      <footer>
        © 2026 CampusConnect | Campus Event Management System
      </footer>
    </>
  );
}

export default App;
