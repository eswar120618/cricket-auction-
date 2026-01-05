import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "./AdminSidebar";
import "./Ownerpage.css"

export default function OwnersPage() {
  const [owners, setOwners] = useState([]);
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    franchise_name: "",
  });

  const load = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/owners/");
    setOwners(res.data);
  };

  const save = async () => {
    if (editId) {
      await axios.put(`http://127.0.0.1:8000/api/owners/${editId}/`, form);
    } else {
      await axios.post("http://127.0.0.1:8000/api/owners/", form);
    }
    setShow(false);
    load();
  };

  const del = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/api/owners/${id}/`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="owners-container">
        <h2>Owners</h2>

        <button
          className="add-btn"
          onClick={() => {
            setShow(true);
            setEditId(null);
            setForm({
              name: "",
              email: "",
              password: "",
              franchise_name: "",
            });
          }}
        >
          Add Owner
        </button>

        {/* Table */}
        <table className="owners-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Franchise</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {owners.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.name}</td>
                <td>{o.email}</td>
                <td>{o.franchise_name}</td>

                <td>
                  <button
                    className="btn-edit"
                    onClick={() => {
                      setEditId(o.id);
                      setForm(o);
                      setShow(true);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="btn-delete"
                    onClick={() => del(o.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Popup Modal */}
        {show && (
          <div className="modal-overlay">
            <div className="modal-box">
              <h3>{editId ? "Edit Owner" : "Add Owner"}</h3>

              <label>Name</label>
              <input
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />

              <label>Email</label>
              <input
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />

              <label>Password</label>
              <input
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />

              <label>Franchise</label>
              <input
                value={form.franchise_name}
                onChange={(e) =>
                  setForm({ ...form, franchise_name: e.target.value })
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
