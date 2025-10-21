import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/dashboard/Sidebar';
import '../style.css';

function ArtistDashboard() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Outlet /> {/* This is where nested pages will render */}
      </main>
    </div>
  );
}

export default ArtistDashboard;