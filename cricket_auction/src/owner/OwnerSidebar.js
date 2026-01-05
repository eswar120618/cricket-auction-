import React from "react";
import { useNavigate } from "react-router-dom";

export default function OwnerSidebar() {
  const nav = useNavigate();

  return (
    <div style={sidebarStyle}>
      <h3>Owner Dashboard</h3>

      <button
        style={btnStyle}
        onClick={() => nav("/owner/dashboard/batsmen")}
      >
        Batsman
      </button>

      <button
        style={btnStyle}
        onClick={() => nav("/owner/dashboard/bowlers")}
      >
        Bowlers
      </button>

      <button
        style={btnStyle}
        onClick={() => nav("/owner/dashboard/allrounders")}
      >
        All-Rounders
      </button>

      <button
        style={btnStyle}
        onClick={() => nav("/owner/dashboard/favourites")}
      >
        Favourites
      </button>

      <button
        style={logoutStyle}
        onClick={() => {
          localStorage.removeItem("owner_token");
          nav("/");
        }}
      >
        Logout
      </button>
    </div>
  );
}

const sidebarStyle = {
  width: "220px",
  background: "#1e1e1e",
  color: "#fff",
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
  height: "100vh",
};

const btnStyle = {
  padding: "10px",
  background: "#333",
  color: "#fff",
  borderRadius: "5px",
  border: "none",
  textAlign: "left",
  cursor: "pointer",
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
