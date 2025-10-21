import React from 'react';
import { Outlet } from 'react-router-dom';
import BookerSidebar from '../components/dashboard/BookerSidebar';
import '../style.css';

function BookerDashboard() {
  return (
    <div className="dashboard-layout">
      <BookerSidebar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default BookerDashboard;