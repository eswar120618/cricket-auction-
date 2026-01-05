import React from "react";
import { Routes, Route } from "react-router-dom";

import OwnerSidebar from "./OwnerSidebar";
import OwnerPlayers from "./OwnerBatsmanPage";
import OwnerFavourites from "./OwnerFavourites";
import OwnerBatsmanPage from "./OwnerBatsmanPage";
import OwnerBowlerPage from "./OwnerBowlerPage";
import OwnerAllrounderPage from "./OwnerAllrounderPage";

export default function OwnerDashboard() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* LEFT SIDEBAR */}
      <OwnerSidebar />

      {/* RIGHT CONTENT */}
      <div style={mainStyle}>
        <Routes>
          <Route path="batsman" element={<OwnerBatsmanPage />} />
          <Route path="bowler" element={<OwnerBowlerPage/>} />
          <Route path="allrounder" element={<OwnerAllrounderPage />} />
          <Route path="favourites" element={<OwnerFavourites />} />

          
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
