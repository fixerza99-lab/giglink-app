import React, { useState } from 'react'; // Import useState
import { formatDate, formatTime } from '../../utils/dateFormatter';
import ConfirmModal from '../ui/ConfirmModal'; // Import our new component

function ViewEventModal({ event, onClose, onDelete, onEdit }) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false); // State to control the confirm modal

  if (!event) return null;

  const booking = event.extendedProps.booking;

  const handleDeleteClick = () => {
    setIsConfirmOpen(true); // Open our custom confirm modal instead of window.confirm
  };

  const handleConfirmDelete = () => {
    onDelete(event.id); // Call the original delete function
    setIsConfirmOpen(false); // Close the confirm modal
  };

  return (
    <>
      <div className="view-event-modal">
        <h2>{event.title}</h2>
        <div className="event-details">
          <p><strong>Date:</strong> {formatDate(event.start)}</p>
          <p><strong>Time:</strong> {formatTime(event.start)}</p>
          {booking.from && <p><strong>From:</strong> {booking.from}</p>}
          <p><strong>Type:</strong> <span className={`event-type-badge event-${booking.extendedProps.type}`}>{booking.extendedProps.type}</span></p>
          <div className="description-section">
            <strong>Description:</strong>
            <p>{booking.description || 'No description provided.'}</p>
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn-edit" onClick={onEdit}>Edit</button>
          <button className="btn-delete" onClick={handleDeleteClick}>Delete</button>
          <button className="btn-close" onClick={onClose}>Close</button>
        </div>
      </div>

      {/* The Confirmation Modal is now part of this component */}
      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Confirm Deletion"
        message={`Are you sure you want to permanently delete the event: "${event.title}"?`}
      />
    </>
  );
}

export default ViewEventModal;