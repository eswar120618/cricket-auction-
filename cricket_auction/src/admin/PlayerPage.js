import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "./AdminSidebar";
import "./PlayerPage.css";

export default function PlayerPage() {
  const [players, setPlayers] = useState([]);
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    country: "",
    runs: "",
    role: "",
  });

  const load = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/players/");
    setPlayers(res.data);
  };

  const save = async () => {
    if (!form.role) {
      alert("Please select a role");
      return;
    }

    if (editId) {
      await axios.put(`http://127.0.0.1:8000/api/players/${editId}/`, form);
    } else {
      await axios.post("http://127.0.0.1:8000/api/players/", form);
    }

    setShow(false);
    load();
  };

  const del = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/api/players/${id}/`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <AdminSidebar />

      <div className="players-container">
        <h2>Batters List</h2>

        <button
          className="add-btn"
          onClick={() => {
            setForm({ name: "", country: "", runs: "", role: "" });
            setEditId(null);
            setShow(true);
          }}
        >
          Add Player
        </button>

        <table className="players-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Country</th>
              <th>Runs</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {players.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.country}</td>
                <td>{p.runs}</td>

                {/* FORMAT ROLE */}
                <td>
                  {p.role === "batsman" && "Batsman"}
                  {p.role === "bowler" && "Bowler"}
                  {p.role === "allrounder" && "All-rounder"}
                </td>

                <td>
                  <button
                    className="btn-edit"
                    onClick={() => {
                      setEditId(p.id);
                      setForm(p);
                      setShow(true);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="btn-delete"
                    onClick={() => del(p.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {show && (
          <div className="modal-overlay">
            <div className="modal-box">
              <h3>{editId ? "Edit Player" : "Add Player"}</h3>

              <label>Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <label>Country</label>
              <input
                value={form.country}
                onChange={(e) =>
                  setForm({ ...form, country: e.target.value })
                }
              />

              <label>Runs</label>
              <input
                type="number"
                value={form.runs}
                onChange={(e) =>
                  setForm({ ...form, runs: e.target.value })
                }
              />

              <label>Role</label>
              <select
                value={form.role}
                onChange={(e) =>
                  setForm({ ...form, role: e.target.value })
                }
              >
                <option value="">Select Role</option>
                <option value="batsman">Batsman</option>
                
              </select>

              <div className="modal-buttons">
                <button className="modal-save" onClick={save}>
                  Save
                </button>
                <button
                  className="modal-cancel"
                  onClick={() => setShow(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
