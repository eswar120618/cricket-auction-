import React from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const nav = useNavigate();

  return (
    <div style={{ display: "flex", height: "100vh" }}>

      {/* Sidebar */}
      <div className="sidebar" style={sidebarStyle}>
        <h3>Admin Dashboard</h3>

        <button
          style={btnStyle}
          onClick={() => nav("/admin/dashboard/owners")}
        >
          Owners
        </button>

        <button
          style={btnStyle}
          onClick={() => nav("/admin/dashboard/players")}
        >
          Batters
        </button>

        <button
          style={btnStyle}
          onClick={() => nav("/admin/dashboard/bowlers")}
        >Bowlers</button>

        <button
          style={btnStyle}
          onClick={() => nav("/admin/dashboard/allrounders")}
        >AllRounders</button>

        <button
          style={logoutStyle}
          onClick={() => nav("/")}
        >
          Logout
        </button>
      </div>

   

    </div>
  );
}

/* Inline Styling */
const sidebarStyle = {
  width: "220px",
  background: "#1e1e1e",
  color: "#fff",
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const btnStyle = {
  padding: "10px",
  background: "#333",
  color: "#fff",
  borderRadius: "5px",
  border: "none",
  cursor: "pointer",
  textAlign: "left",
};

const logoutStyle = {
  padding: "10px",
  background: "#b30000",
  color: "#fff",
  borderRadius: "5px",
  border: "none",
  cursor: "pointer",
  marginTop: "20px",
};

const mainStyle = {
  flex: 1,
  padding: "20px",
  background: "#f5f5f5",
};
