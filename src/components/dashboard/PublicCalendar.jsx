import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import { useBookings } from '../../context/BookingContext';
import '../../style.css';

function PublicCalendar() {
  const { upcomingGigs } = useBookings();

  // Mark all confirmed gigs simply as "Booked"
  const events = upcomingGigs.map(gig => ({
    start: gig.date,
    display: 'background', // This colors the whole day
    color: '#C792EA' // A light purple to show unavailability
  }));

  return (
    <div className="public-calendar-container">
      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        weekends={true}
        events={events}
        headerToolbar={{
          left: 'prev',
          center: 'title',
          right: 'next'
        }}
        height="auto"
        contentHeight="auto"
        editable={false} // Makes it read-only
      />
    </div>
  );
}

export default PublicCalendar;