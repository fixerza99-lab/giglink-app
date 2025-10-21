import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBookings } from '../../context/BookingContext';
import { formatDate, formatTime } from '../../utils/dateFormatter';

function BookingDetails() {
  const { bookingId } = useParams();
  const { bookings, acceptBooking, declineBooking } = useBookings();
  const navigate = useNavigate();

  const booking = bookings.find(b => b.id === parseInt(bookingId));

  if (!booking) {
    return (
      <div className="dashboard-page">
        <h1>Booking Not Found</h1>
        <p>This booking may have been cancelled or does not exist.</p>
      </div>
    );
  }

  const handleAccept = () => {
    acceptBooking(booking.id);
    navigate('/artist-dashboard');
  };

  const handleDecline = () => {
    declineBooking(booking.id);
    navigate('/artist-dashboard');
  };

  return (
    <div className="dashboard-page">
      <h1>{booking.event}</h1>
      <div className="details-card">
        <h3>Booking Details</h3>
        <div className="details-grid">
            <div className="detail-item"><span>Date</span><strong>{formatDate(booking.date)}</strong></div>
            <div className="detail-item"><span>Time</span><strong>{formatTime(booking.date)}</strong></div>
            <div className="detail-item"><span>From</span><strong>{booking.from || 'Directly Added'}</strong></div>
            <div className="detail-item"><span>Status</span><strong className={`status-${booking.status}`}>{booking.status}</strong></div>
            <div className="detail-item"><span>Description</span><p>{booking.description || 'No additional details provided.'}</p></div>
        </div>

        {booking.status === 'pending' && (
          <div className="action-buttons-details">
            <button onClick={handleAccept} className="btn-accept">Accept Booking</button>
            <button onClick={handleDecline} className="btn-decline">Decline Booking</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookingDetails;