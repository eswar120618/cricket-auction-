import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./Home";

// Admin Pages
import AdminLogin from "./admin/AdminLogin";
import AdminSidebar from "./admin/AdminSidebar";
import OwnerPage from "./admin/OwnerPage";
import PlayerPage from "./admin/PlayerPage";
import BowlerPage from "./admin/BowlerPage";
import AllRounderPage from "./admin/AllRounderPage"

// Owner Pages
import OwnerDashboard from "./owner/OwnerDashboard";
import OwnerBatsmanPage from "./owner/OwnerBatsmanPage";
import OwnerBowlerPage from "./owner/OwnerBowlerPage";
import OwnerAllrounderPage from "./owner/OwnerAllrounderPage";
import OwnerFavourites from "./owner/OwnerFavourites";
import OwnerLogin from './owner/OwnerLogin'


export default function App() {
  return (
    <Routes>

      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Admin */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminSidebar />} />

      <Route path="/admin/dashboard/owners" element={<OwnerPage />} />
      <Route path="/admin/dashboard/players" element={<PlayerPage />} />
      <Route path="/admin/dashboard/bowlers" element={<BowlerPage />} />
      <Route path="/admin/dashboard/allrounders" element={<AllRounderPage />} />

      {/* Owner */}
      <Route path="/owner/login" element={<OwnerLogin />} />

      {/* FIXED: MUST HAVE /* */}
      <Route path="/owner/dashboard/*" element={<OwnerDashboard />} />

      {/* Nested Owner Routes */}

      <Route path="/owner/dashboard/batsmen" element={<OwnerBatsmanPage />} />
      <Route path="/owner/dashboard/bowlers" element={<OwnerBowlerPage />} />
      <Route path="/owner/dashboard/allrounders" element={<OwnerAllrounderPage />} />
      <Route path="/owner/dashboard/favourites" element={<OwnerFavourites />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
