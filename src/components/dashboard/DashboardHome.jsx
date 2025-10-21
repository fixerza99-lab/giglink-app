import React from 'react';
import { Link } from 'react-router-dom';
import { useBookings } from '../../context/BookingContext';
import { formatDate, formatTime } from '../../utils/dateFormatter';
import '../../style.css';

function DashboardHome() {
  const { upcomingGigs, newRequests, acceptBooking, declineBooking } = useBookings();

  return (
    <div className="dashboard-page">
      <h1>Welcome Back, Artist!</h1>
      <p>Here is a summary of your upcoming activity.</p>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Upcoming Gigs</h3>
          <ul className="item-list">
            {upcomingGigs.map(gig => (
              <li key={gig.id}>
                <Link to={`/artist-dashboard/bookings/${gig.id}`} className="item-link">
                  <div className="item-info">
                    <strong>{gig.event}</strong>
                    <span>{formatDate(gig.date)} at {formatTime(gig.date)}</span>
                  </div>
                </Link>
                <span className="status-confirmed">Confirmed</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="dashboard-card">
          <h3>New Booking Requests</h3>
          <ul className="item-list">
            {newRequests.map(request => (
              <li key={request.id}>
                <Link to={`/artist-dashboard/bookings/${request.id}`} className="item-link">
                  <div className="item-info">
                    <strong>{request.event}</strong>
                    <span>{formatDate(request.date)} at {formatTime(request.date)}</span>
                  </div>
                </Link>
                <div className="action-buttons">
                  <button className="btn-accept" onClick={() => acceptBooking(request.id)}>Accept</button>
                  <button className="btn-decline" onClick={() => declineBooking(request.id)}>Decline</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default DashboardHome;