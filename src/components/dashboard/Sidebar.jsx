import React from 'react';
import { NavLink } from 'react-router-dom';
import '../../style.css';

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>GigLink</h2>
        <span>Artist Panel</span>
      </div>
      <ul className="sidebar-nav">
        <li>
          <NavLink to="/artist-dashboard" end>
            🏠 Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/artist-dashboard/calendar">
            📅 Calendar
          </NavLink>
        </li>
        <li>
          <NavLink to="/artist-dashboard/bookings">
            🎵 My Bookings
          </NavLink>
        </li>
        <li>
          <NavLink to="/artist-dashboard/messages">
            💬 Messages
          </NavLink>
        </li>
        <li>
          <NavLink to="/artist-dashboard/profile">
            👤 Profile
          </NavLink>
        </li>
      </ul>
      <div className="sidebar-footer">
        <NavLink to="/">
          ← Back to Site
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;