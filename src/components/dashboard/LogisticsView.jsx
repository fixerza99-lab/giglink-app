import React from 'react';
import { Link } from 'react-router-dom';
import { useBookings } from '../../context/BookingContext';
import { formatDate } from '../../utils/dateFormatter';
import '../../style.css';

function LogisticsView() {
  const { upcomingGigs } = useBookings();

  // Filter for only gigs that have logistics info and are in the future
  const upcomingTrips = upcomingGigs.filter(gig => gig.logistics && new Date(gig.date) >= new Date());

  return (
    <div className="dashboard-page">
      <h1>Upcoming Logistics</h1>
      <p>All your confirmed transport details for upcoming shows.</p>

      <div className="logistics-list">
        {upcomingTrips.length > 0 ? (
          upcomingTrips.map(trip => (
            <Link key={trip.id} to={`/artist-dashboard/bookings/${trip.id}`} className="logistics-card-link">
              <div className="logistics-card-item">
                <h3>{trip.event}</h3>
                <div className="logistics-item-details">
                  <span><strong>Date:</strong> {formatDate(trip.date)}</span>
                  <span><strong>Pickup Time:</strong> {trip.logistics.pickupTime}</span>
                  <span><strong>Driver:</strong> {trip.logistics.driverName}</span>
                </div>
                <span className="view-details-prompt">View Full Details →</span>
              </div>
            </Link>
          ))
        ) : (
          <div className="logistics-card-item empty">
            <p>No upcoming transport details found.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default LogisticsView;