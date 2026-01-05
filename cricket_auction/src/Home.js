import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";   // <-- Add CSS file

export default function Home() {
  const nav = useNavigate();

  return (
    <div className="home-container">

      <div className="home-card">
        <h1 className="title">Cricket Auction System</h1>

        <button className="btn btn-primary"
          onClick={() => nav("/admin/login")}>
          Admin Login
        </button>

        <button className="btn btn-secondary"
          onClick={() => nav("/owner/login")}>
          Owner Login
        </button>
      </div>

    </div>
  );
}
