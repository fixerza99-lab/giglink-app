import React, { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { useBookings } from '../../context/BookingContext';
import Modal from '../ui/Modal';
import EventForm from './EventForm';
import ViewEventModal from './ViewEventModal';

function CalendarView() {
  const { upcomingGigs, addBooking, deleteBooking, updateBooking } = useBookings();
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const events = upcomingGigs.map(gig => ({
    id: gig.id,
    title: gig.event,
    start: gig.date,
    extendedProps: {
      type: gig.extendedProps.type,
      booking: gig
    },
  }));

  const handleDateClick = (arg) => {
    setSelectedDate(arg.dateStr);
    setSelectedEvent(null); // Ensure we are in "add" mode
    setIsFormModalOpen(true);
  };

  const handleEventClick = (clickInfo) => {
    setSelectedEvent(clickInfo.event);
    setIsViewModalOpen(true);
  };

  const handleEditClick = () => {
    setIsViewModalOpen(false); // Close the view modal
    setIsFormModalOpen(true);  // Open the form modal for editing
  };

  const handleSaveEvent = (title, time, type) => {
    if (selectedEvent) { // We are editing an existing event
      const eventDate = new Date(selectedEvent.start).toISOString().split('T')[0];
      const updatedData = {
        event: title,
        date: `${eventDate}T${time}:00`,
        extendedProps: { type }
      };
      updateBooking(parseInt(selectedEvent.id), updatedData);
    } else { // We are adding a new event
      const dateTime = `${selectedDate}T${time}:00`;
      addBooking({ event: title, date: dateTime, extendedProps: { type } });
    }
    setIsFormModalOpen(false);
    setSelectedEvent(null);
  };

  const handleDeleteEvent = (id) => {
    deleteBooking(parseInt(id));
    setIsViewModalOpen(false);
  };

  return (
    <div className="dashboard-page">
      <h1>Your Availability Calendar</h1>
      <p>Click a date to add, or click an event to manage.</p>
      
      <div className="calendar-container">
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          events={events}
          dateClick={handleDateClick}
          eventClick={handleEventClick}
          eventTimeFormat={{
            hour: '2-digit', minute: '2-digit', hour12: true, meridiem: 'short'
          }}
          headerToolbar={{
            left: 'prev,next today', center: 'title', right: 'dayGridMonth,dayGridWeek'
          }}
          height="auto"
          eventClassNames={(arg) => `event-${arg.event.extendedProps.type}`}
        />
      </div>

      <Modal isOpen={isFormModalOpen} onClose={() => setIsFormModalOpen(false)}>
        <EventForm
          onSave={handleSaveEvent}
          onClose={() => setIsFormModalOpen(false)}
          date={selectedDate}
          eventToEdit={selectedEvent} // Pass the event to be edited
        />
      </Modal>

      <Modal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)}>
        <ViewEventModal
          event={selectedEvent}
          onClose={() => setIsViewModalOpen(false)}
          onDelete={handleDeleteEvent}
          onEdit={handleEditClick} // Connect the edit handler
        />
      </Modal>
    </div>
  );
}

export default CalendarView;