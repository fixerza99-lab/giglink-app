import React, { createContext, useContext, useState } from 'react';

// Added 'logistics' object to confirmed bookings
const initialBookings = [
  { id: 1, event: 'Rockville Music Fest', date: '2025-10-25T20:00:00', status: 'confirmed', description: 'Main stage performance at 8 PM.', extendedProps: { type: 'giglink' }, logistics: { driverName: 'John Doe', vehicle: 'White Toyota Quantum', pickupTime: '18:00', contact: '082 123 4567' } },
  { id: 2, event: 'Private Party - Sandton', date: '2025-08-08T19:30:00', status: 'confirmed', description: 'Acoustic set.', extendedProps: { type: 'giglink' }, logistics: { driverName: 'Peter Pan', vehicle: 'Black Mercedes Sprinter', pickupTime: '17:30', contact: '083 765 4321' } },
  { id: 3, event: 'NYE Festival PTA', date: '2025-12-31T23:00:00', from: 'Big Events Inc.', status: 'pending', description: 'Headline slot.', extendedProps: { type: 'giglink' } },
  { id: 4, event: 'Corporate Year-End', date: '2025-12-01T18:00:00', from: 'TechSolutions GP', status: 'pending', description: '30-minute performance.', extendedProps: { type: 'giglink' } },
];

const initialConversations = [
  { id: 1, bookerName: 'Big Events Inc.', lastMessage: 'Sounds great!', messages: [] },
  { id: 2, bookerName: 'TechSolutions GP', lastMessage: 'Can you send your rider?', messages: [] },
];

const BookingContext = createContext();

export function useBookings() {
  return useContext(BookingContext);
}

export function BookingProvider({ children }) {
  // ... All the functions (useState, acceptBooking, etc.) remain exactly the same ...
  // No changes are needed below this line in this file
  const [bookings, setBookings] = useState(initialBookings);
  const [conversations, setConversations] = useState(initialConversations);

  const acceptBooking = (id) => { setBookings(current => current.map(b => b.id === id ? { ...b, status: 'confirmed' } : b)); };
  const declineBooking = (id) => { setBookings(current => current.filter(b => b.id !== id)); };
  const addBooking = (newEvent) => { setBookings(current => [...current, { ...newEvent, id: Date.now(), status: 'confirmed' }]); };
  const deleteBooking = (id) => { setBookings(current => current.filter(b => b.id !== id)); };
  const updateBooking = (id, updatedData) => { setBookings(current => current.map(b => (b.id === id ? { ...b, ...updatedData } : b))); };
  const sendMessage = (conversationId, messageText) => { /* ... */ };

  const upcomingGigs = bookings.filter(b => b.status === 'confirmed');
  const newRequests = bookings.filter(b => b.status === 'pending');

  const value = { bookings, upcomingGigs, newRequests, acceptBooking, declineBooking, addBooking, deleteBooking, updateBooking, conversations, sendMessage, };
  return ( <BookingContext.Provider value={value}> {children} </BookingContext.Provider> );
}