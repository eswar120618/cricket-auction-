import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const nav = useNavigate();

  return (
    <nav className="navbar">
      <h2>Auction System</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/admin/login">Admin</Link>
        <Link to="/owner/login">Owner</Link>
        <button onClick={() => nav("/")}>Logout</button>
      </div>
    </nav>
  );
}
