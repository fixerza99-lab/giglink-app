import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style.css";

export default function BookerLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      navigate("/booker-dashboard");
    } else {
      alert("Please enter your email and password.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container appear">
        <h1>Booker Login</h1>
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
        <p>Forgot password? <a href="#">Reset here</a></p>
      </div>
    </div>
  );
}
