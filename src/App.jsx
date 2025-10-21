import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage.jsx";
import ArtistLogin from "./pages/ArtistLogin.jsx";
import BookerLogin from "./pages/BookerLogin.jsx";
import ArtistDashboard from "./pages/ArtistDashboard.jsx";
import BookerDashboard from "./pages/BookerDashboard.jsx"; // New Import
import { BookingProvider } from "./context/BookingContext.jsx";

// ... other imports
import ArtistFeed from "./components/dashboard/ArtistFeed.jsx"; // New Import
import BookerBookingsView from "./components/dashboard/BookerBookingsView.jsx"; // New Import

import "./style.css";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/artist-login" element={<ArtistLogin />} />
        <Route path="/booker-login" element={<BookerLogin />} />

        {/* Artist Dashboard Routes */}
        <Route
          path="/artist-dashboard"
          element={ <BookingProvider> <ArtistDashboard /> </BookingProvider> }
        >
          {/* ... artist routes ... */}
        </Route>
        
        {/* Booker Dashboard Routes */}
        <Route path="/booker-dashboard" element={<BookerDashboard />}>
          <Route index element={<ArtistFeed />} />
          <Route path="my-bookings" element={<BookerBookingsView />} />
        </Route>

      </Routes>
    </Router>
  );
}