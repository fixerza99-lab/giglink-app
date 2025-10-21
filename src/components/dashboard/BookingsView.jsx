import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBookings } from '../../context/BookingContext';
import { formatDate, formatTime } from '../../utils/dateFormatter';
import '../../style.css';

function BookingsView() {
  const { bookings } = useBookings();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  const filteredBookings = bookings
    .filter(booking => {
      if (filter === 'all') return true;
      if (filter === 'upcoming') return booking.status === 'confirmed' && new Date(booking.date) >= new Date();
      if (filter === 'pending') return booking.status === 'pending';
      if (filter === 'past') return booking.status === 'confirmed' && new Date(booking.date) < new Date();
      return true;
    })
    .filter(booking =>
      booking.event.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="dashboard-page">
      <h1>My Bookings</h1>
      <p>Search and filter through all of your gigs.</p>

      <div className="booking-controls">
        <input
          type="text"
          placeholder="Search by event name..."
          className="search-bar"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="filter-buttons">
          <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>All</button>
          <button onClick={() => setFilter('upcoming')} className={filter === 'upcoming' ? 'active' : ''}>Upcoming</button>
          <button onClick={() => setFilter('pending')} className={filter === 'pending' ? 'active' : ''}>Pending</button>
          <button onClick={() => setFilter('past')} className={filter === 'past' ? 'active' : ''}>Past</button>
        </div>
      </div>

      <div className="bookings-table-container">
        <table className="bookings-table">
          <thead>
            <tr>
              <th>Event</th>
              <th>Date & Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.length > 0 ? (
              filteredBookings.map(booking => (
                <tr key={booking.id}>
                  <td>{booking.event}</td>
                  <td>{formatDate(booking.date)} at {formatTime(booking.date)}</td>
                  <td>
                    <span className={`status-badge status-${booking.status}`}>{booking.status}</span>
                  </td>
                  <td>
                    <Link to={`/artist-dashboard/bookings/${booking.id}`} className="btn-view-details">
                      View Details
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No bookings found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BookingsView;