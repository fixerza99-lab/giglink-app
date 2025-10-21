import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../style.css";

const BookArtist = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { artist } = location.state || {};
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    bookingType: "Individual",
    venue: "",
    description: "",
    timeSlot: "",
    agree: false,
  });
  const [confirmation, setConfirmation] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agree) {
      alert("You must agree to T&Cs");
      return;
    }
    setConfirmation(true);
  };

  if (!artist) {
    return (
      <div className="fade-in text-center mt-20 text-white">
        <p>No artist selected.</p>
        <button className="btn mt-4" onClick={() => navigate("/booker-dashboard")}>
          Back to Feed
        </button>
      </div>
    );
  }

  return (
    <div className="fade-in p-8 text-white">
      <h2 className="text-3xl font-bold mb-6">Book {artist.name}</h2>

      <form className="booking-form bg-purple-900 p-6 rounded-lg shadow-md max-w-lg mx-auto" onSubmit={handleSubmit}>
        <label>Your Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Company Name:</label>
        <input
          type="text"
          name="company"
          value={formData.company}
          onChange={handleChange}
        />

        <label>Booking Type:</label>
        <select name="bookingType" value={formData.bookingType} onChange={handleChange}>
          <option value="Individual">Individual</option>
          <option value="Company">Company</option>
        </select>

        <label>Venue Name & Location:</label>
        <input
          type="text"
          name="venue"
          value={formData.venue}
          onChange={handleChange}
          required
        />

        <label>Event Description:</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <label>Time Slot:</label>
        <input
          type="time"
          name="timeSlot"
          value={formData.timeSlot}
          onChange={handleChange}
          required
        />

        <label>
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
          />{" "}
          I agree to the Terms & Conditions
        </label>

        <button type="submit" className="btn mt-4">Submit Booking</button>
      </form>

      {confirmation && (
        <div className="confirmation-popup fade-in mt-6 p-6 bg-green-400 text-black rounded-lg max-w-md mx-auto text-center">
          <h3 className="text-2xl font-bold">Booking Confirmed!</h3>
          <p>You have successfully booked {artist.name}.</p>
          <button className="btn mt-4" onClick={() => navigate("/booker-dashboard")}>
            Back to Feed
          </button>
        </div>
      )}
    </div>
  );
};

export default BookArtist;
