import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Owner.css"

export default function OwnerLogin() {
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const ownerLogin = async () => {
    return await axios.post("http://127.0.0.1:8000/api/owners/login/", {
      email,
      password,
    });
  };

  const submit = async (e) => {
  e.preventDefault();
  try {
    const res = await ownerLogin();
    localStorage.setItem("owner_id", res.data.owner_id);
    nav("/owner/dashboard");
  } catch {
    alert("Invalid Owner Credentials");
  }
};


  return (
    <div className="login-container">
      <div className="login-card">

        <h2>Owner Login</h2>

        <form onSubmit={submit}>
          
          <label>Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn-primary">Login</button>
        </form>

        <button className="btn-secondary" onClick={() => nav("/")}>
          Back
        </button>

      </div>
    </div>
  );
}
