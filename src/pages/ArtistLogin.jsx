import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style.css";

export default function ArtistLogin() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && code) {
      navigate("/artist-dashboard");
    } else {
      alert("Please enter your email and unique code.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container appear">
        <h1>Artist Login</h1>
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label>Unique Code</label>
          <input
            type="text"
            placeholder="Enter your unique code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
        <p>Don’t have a code? Contact support.</p>
      </div>
    </div>
  );
}
