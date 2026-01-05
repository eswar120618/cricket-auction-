import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "./AdminSidebar";
import "./PlayerPage.css"; 

export default function BowlerPage() {
  const [players, setPlayers] = useState([]);
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    country: "",
    wickets: "",
    role: "Bowler", 
  });

  
  const load = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/bowlers/");
    setPlayers(res.data);
  };

  // ✅ Save bowler with correct data
  const save = async () => {
    const submitData = {
      name: form.name,
      country: form.country,
      runs: 0,
      wickets: parseInt(form.wickets),
      role: "Bowler",
    };

    if (editId) {
      await axios.put(
        `http://127.0.0.1:8000/api/bowlers/${editId}/`,
        submitData
      );
    } else {
      await axios.post(`http://127.0.0.1:8000/api/bowlers/`, submitData);
    }

    setShow(false);
    load();
  };

  const del = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/api/bowlers/${id}/`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <AdminSidebar />

      <div className="players-container">
        <h2>Bowlers List</h2>

        <button
          className="add-btn"
          onClick={() => {
            setForm({
              name: "",
              country: "",
              wickets: "",
              role: "Bowler",
            });
            setEditId(null);
            setShow(true);
          }}
        >
          Add Bowler
        </button>

        <table className="players-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Country</th>
              <th>Wickets</th>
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
                <td>{p.wickets}</td>
                <td>{p.role}</td>

                <td>
                  <button
                    className="btn-edit"
                    onClick={() => {
                      setEditId(p.id);
                      setForm({
                        name: p.name,
                        country: p.country,
                        wickets: p.wickets,
                        role: "Bowler",
                      });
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
              <h3>{editId ? "Edit Bowler" : "Add Bowler"}</h3>

              <label>Name</label>
              <input
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />

              <label>Country</label>
              <input
                value={form.country}
                onChange={(e) =>
                  setForm({ ...form, country: e.target.value })
                }
              />

              <label>Wickets</label>
              <input
                type="number"
                value={form.wickets}
                onChange={(e) =>
                  setForm({ ...form, wickets: e.target.value })
                }
              />

              <label>Role</label>
              <select
                value={form.role}
                disabled   // Bowler role should not change
              >
                <option value="Bowler">Bowler</option>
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
