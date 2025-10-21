import React from 'react';
import { NavLink } from 'react-router-dom';
import '../../style.css';

function BookerSidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>GigLink</h2>
        <span>Booker Panel</span>
      </div>
      <ul className="sidebar-nav">
        <li>
          <NavLink to="/booker-dashboard" end>
            🔍 Find Artists
          </NavLink>
        </li>
        <li>
          <NavLink to="/booker-dashboard/my-bookings">
            📅 My Bookings
          </NavLink>
        </li>
        <li>
          <NavLink to="/booker-dashboard/messages">
            💬 Messages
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

export default BookerSidebar;