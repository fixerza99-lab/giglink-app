import React, { useState, useEffect } from 'react';

function EventForm({ onSave, onClose, date, eventToEdit }) {
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('12:00');
  const [type, setType] = useState('booking');

  // This will pre-fill the form if we are editing an event
  useEffect(() => {
    if (eventToEdit) {
      const eventDate = new Date(eventToEdit.start);
      setTitle(eventToEdit.title);
      setTime(eventDate.toTimeString().slice(0, 5)); // Extracts HH:MM from the date
      setType(eventToEdit.extendedProps.type);
    }
  }, [eventToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      onSave(title, time, type);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="event-form">
      <h3>{eventToEdit ? 'Edit Event' : `Add Event for ${date}`}</h3>
      
      <label className="form-label">Event Type:</label>
      <select value={type} onChange={(e) => setType(e.target.value)} className="event-type-select">
        <option value="booking">External Booking</option>
        <option value="personal">Personal / Unavailable</option>
      </select>

      <label className="form-label">Event Name:</label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="e.g., Rehearsal or Private Gig"
        autoFocus
      />
      
      <label className="form-label">Event Time:</label>
      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <div className="form-actions">
        <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
        <button type="submit" className="btn-save">{eventToEdit ? 'Update Event' : 'Save Event'}</button>
      </div>
    </form>
  );
}

export default EventForm;