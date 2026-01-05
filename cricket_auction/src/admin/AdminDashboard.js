import React from "react";
import { Routes, Route } from "react-router-dom";

import AdminSidebar from "./AdminSidebar";
import OwnerPage from "./OwnerPage";
import PlayerPage from "./PlayerPage";

export default function AdminDashboard() {
  return (
    <div style={{ display: "flex" }}>
      
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div style={mainStyle}>
        <Routes>
          {/* <Route path="owners" element={<OwnerPage />} />
          <Route path="players" element={<PlayerPage />} /> */}
          {/* <Route path="/" element={<h2>Select an option</h2>} /> */}
        </Routes>
      </div>

    </div>
  );
}

const mainStyle = {
  flex: 1,
  padding: "20px",
  background: "#f5f5f5",
};
