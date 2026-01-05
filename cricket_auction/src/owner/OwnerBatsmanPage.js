import React, { useEffect, useState } from "react";
import axios from "axios";
import OwnerSidebar from "./OwnerSidebar";

export default function OwnerBatsmanPage() {
  const [players, setPlayers] = useState([]);
  const [favIds, setFavIds] = useState([]);

  const ownerId = localStorage.getItem("owner_id");

  const loadFavourites = async () => {
    const res = await axios.get(
      `http://127.0.0.1:8000/api/owner/favourites/?owner_id=${ownerId}`
    );
    setFavIds(res.data.map((f) => f.player.id));
  };

  const fetchBatsmen = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/batsman/");
    setPlayers(res.data);
  };

  const addToFav = async (playerId) => {
    try {
      await axios.post("http://127.0.0.1:8000/api/owner/favourites/", {
        owner_id: ownerId,
        player_id: playerId,
      });

      setFavIds((prev) => [...prev, playerId]);

    } catch (error) {
      alert("Login required or token missing.");
    }
  };

  useEffect(() => {
    fetchBatsmen();
    loadFavourites();

    const removed = localStorage.getItem("removed_player");
    if (removed) {
      setFavIds((prev) => prev.filter((id) => id !== Number(removed)));
      localStorage.removeItem("removed_player");
    }
  }, []);

  return (
    <div style={{ display: "flex", background: "#f5f5f5", minHeight: "100vh" }}>
      <OwnerSidebar />

      <div style={{ flexGrow: 1, padding: "20px" }}>
        <h2>Batsmen</h2>

        <div style={gridStyle}>
          {players.map((player) => {
            const isFav = favIds.includes(player.id);

            return (
              <div key={player.id} style={cardStyle}>
                <h3>{player.name}</h3>

                <p><b>Country:</b> {player.country}</p>
                <p><b>Runs:</b> {player.runs}</p>
                <p><b>Role:</b> {player.role}</p>

                <button
                  style={{
                    ...buttonStyle,
                    background: isFav ? "#999" : "#007bff",
                    cursor: isFav ? "not-allowed" : "pointer",
                  }}
                  disabled={isFav}
                  onClick={() => addToFav(player.id)}
                >
                  {isFav ? "Added ✓" : "Add to Favourites"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================
      STYLES FIXED
=========================== */

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "20px",
};

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
};

const buttonStyle = {
  marginTop: "10px",
  padding: "10px 15px",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};
