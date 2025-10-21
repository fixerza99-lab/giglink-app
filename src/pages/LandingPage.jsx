import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const hero = document.querySelector(".hero");
    const sections = document.querySelectorAll("section, footer");

    setTimeout(() => hero.classList.add("appear"), 100);

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add("appear");
        });
      },
      { threshold: 0.1 }
    );

    sections.forEach(section => observer.observe(section));
  }, []);

  return (
    <>
      <nav>
        <div className="logo">GigLink</div>
        <ul className="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#how">How it works</a></li>
          <li><a href="#plans">Subscription Plans</a></li>
          <li><a href="#contact">Contact Us</a></li>
        </ul>
      </nav>

      <div className="hero">
        <h1>Welcome to GigLink</h1>
        <p>Your all-in-one artist logistics & booking platform</p>
        <div className="hero-buttons">
          <button className="artist-btn" onClick={() => navigate("/artist-login")}>I'm an Artist</button>
          <button className="booker-btn" onClick={() => navigate("/booker-login")}>I'm a Booker</button>
        </div>
      </div>

      <section id="features">
        <h2>Features</h2>
        <div className="feature-cards">
          <div className="card">Booking Management</div>
          <div className="card">Transport & Logistics</div>
          <div className="card">In-App Chat</div>
          <div className="card">Availability Calendar</div>
          <div className="card">Event Reminders</div>
          <div className="card">Rating & Reviews</div>
          <div className="card">Digital Contracts</div>
          <div className="card">Profile Management</div>
          <div className="card">GPS Tracking</div>
          <div className="card">Notifications</div>
          <div className="card">Alternative Artist Suggestions</div>
          <div className="card">Admin Dashboard</div>
        </div>
      </section>

      <section id="how">
        <h2>How It Works</h2>
        <ul className="how-list">
          <li>Artists register and set availability.</li>
          <li>Bookers search artists and submit bookings.</li>
          <li>Artists accept, reschedule, or decline bookings.</li>
          <li>In-app chat opens after confirmation.</li>
          <li>Logistics & transport coordinated by the company.</li>
        </ul>
      </section>

      <section id="plans">
        <h2>Subscription Plans</h2>
        <div className="plan-cards">
          <div className="plan-card">
            <h3>Basic - R 5 000</h3>
            <ul>
              <li>Booking management</li>
              <li>In-app notifications</li>
            </ul>
          </div>
          <div className="plan-card">
            <h3>Pro - R 10 000</h3>
            <ul>
              <li>All Basic features</li>
              <li>Transport coordination</li>
              <li>Calendar sync</li>
            </ul>
          </div>
          <div className="plan-card">
            <h3>Premium - R 20 000</h3>
            <ul>
              <li>All Pro features</li>
              <li>Full logistics support</li>
              <li>Flight & event management</li>
            </ul>
          </div>
        </div>
      </section>

      <footer id="contact">
        Contact Us: support@giglink.app
      </footer>
    </>
  );
}

export default LandingPage;
