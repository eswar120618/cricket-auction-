import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "./AdminSidebar";
import "./PlayerPage.css";

export default function AllrounderPage() {
  const [players, setPlayers] = useState([]);
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    country: "",
    runs: "",
    wickets: "",
    role: "allrounder",
  });

  const load = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/allrounders/");
    setPlayers(res.data);
  };

  const save = async () => {
    const payload = {
      name: form.name,
      country: form.country,
      runs: parseInt(form.runs),
      wickets: parseInt(form.wickets),
      role: "allrounder",
    };

    if (editId) {
      await axios.put(
        `http://127.0.0.1:8000/api/allrounders/${editId}/`,
        payload
      );
    } else {
      await axios.post("http://127.0.0.1:8000/api/allrounders/", payload);
    }

    setShow(false);
    load();
  };

  const del = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/api/allrounders/${id}/`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <AdminSidebar />

      <div className="players-container">
        <h2>All-Rounders List</h2>

        <button
          className="add-btn"
          onClick={() => {
            setForm({
              name: "",
              country: "",
              runs: "",
              wickets: "",
              role: "allrounder",
            });
            setEditId(null);
            setShow(true);
          }}
        >
          Add All-Rounder
        </button>

        <table className="players-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Country</th>
              <th>Runs</th>
              <th>Wickets</th>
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
                <td>{p.wickets}</td>

                <td>
                  <button
                    className="btn-edit"
                    onClick={() => {
                      setEditId(p.id);
                      setForm({
                        name: p.name,
                        country: p.country,
                        runs: p.runs,
                        wickets: p.wickets,
                        role: "allrounder",
                      });
                      setShow(true);
                    }}
                  >
                    Edit
                  </button>

                  <button className="btn-delete" onClick={() => del(p.id)}>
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
              <h3>{editId ? "Edit All-Rounder" : "Add All-Rounder"}</h3>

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
                onChange={(e) => setForm({ ...form, runs: e.target.value })}
              />

              <label>Wickets</label>
              <input
                type="number"
                value={form.wickets}
                onChange={(e) =>
                  setForm({ ...form, wickets: e.target.value })
                }
              />

              <div className="modal-buttons">
                <button className="modal-save" onClick={save}>
                  Save
                </button>
                <button className="modal-cancel" onClick={() => setShow(false)}>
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
