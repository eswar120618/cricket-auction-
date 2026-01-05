import React, { useEffect, useState } from "react";
import axios from "axios";
import OwnerSidebar from "./OwnerSidebar";

export default function OwnerFavourites() {
  const [players, setPlayers] = useState([]);

  // ================== LOAD FAVOURITES ==================
  const fetchFavourites = async () => {
    const ownerId = localStorage.getItem("owner_id");

    const res = await axios.get(
      `http://127.0.0.1:8000/api/owner/favourites/?owner_id=${ownerId}`
    );

    setPlayers(res.data);
  };

  // ================== REMOVE FAV ==================
  const removeFav = async (favId) => {
  try {
    const res = await axios.delete(
      `http://127.0.0.1:8000/api/owner/favourites/${favId}/`
    );

    // store removed player so other pages can refresh UI
    localStorage.setItem("removed_player", res.data.player_id);

    fetchFavourites();
  } catch (error) {
    alert("Error removing favourite");
  }
};

  useEffect(() => {
    fetchFavourites();
  }, []);

  return (
    <div style={layoutStyle}>
      
      {/* Sidebar */}
      <OwnerSidebar />

      {/* Content */}
      <div style={contentStyle}>
        <h2>My Favourite Players</h2>

        <div style={gridStyle}>
          {players.map((fav) => (
            <div key={fav.id} style={cardStyle}>
              <h3>{fav.player.name}</h3>

              <p><b>Country:</b> {fav.player.country}</p>
              <p><b>Runs:</b> {fav.player.runs}</p>
              <p><b>Wickets:</b> {fav.player.wickets}</p>
              <p><b>Role:</b> {fav.player.role}</p>

              <button style={removeBtn} onClick={() => removeFav(fav.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

// =========== STYLES ===========

const layoutStyle = {
  display: "flex",
  background: "#f5f5f5",
  minHeight: "100vh",
};

const contentStyle = {
  flexGrow: 1,
  padding: "20px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "20px",
  marginTop: "20px",
};

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
};

const removeBtn = {
  marginTop: "10px",
  padding: "10px 15px",
  background: "red",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};
