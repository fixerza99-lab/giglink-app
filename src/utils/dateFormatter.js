// This function formats the date into: 25 October, Saturday, 2025
export const formatDate = (dateString) => {
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-ZA', options);
};

// This function formats the time into: 08:00 PM
export const formatTime = (dateString) => {
  const options = { hour: '2-digit', minute: '2-digit', hour12: true };
  return new Date(dateString).toLocaleTimeString('en-ZA', options).replace(/\s/g, ''); // Removes space for "PM" -> "PM"
};