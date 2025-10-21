import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../style.css';

// Sample data for artists on the platform
const allArtists = [
  { id: 'mpintjii_the_goat', name: 'Mpintjii_The Goat', genre: 'Amapiano & Afro-Tech', profilePicture: 'https://via.placeholder.com/150' },
  { id: 'dj_vibes', name: 'DJ Vibes', genre: 'House & Deep House', profilePicture: 'https://via.placeholder.com/150?text=Vibes' },
  { id: 'lira_soul', name: 'Lira Soul', genre: 'Afro-Soul & Jazz', profilePicture: 'https://via.placeholder.com/150?text=Lira' },
  { id: 'rockstar_zane', name: 'Rockstar Zane', genre: 'Indie Rock', profilePicture: 'https://via.placeholder.com/150?text=Zane' },
];

function ArtistFeed() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredArtists = allArtists.filter(artist =>
    artist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    artist.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard-page">
      <h1>Find Artists</h1>
      <p>Search for artists by name or genre.</p>

      <div className="booking-controls">
        <input
          type="text"
          placeholder="Search for an artist..."
          className="search-bar"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="artist-feed-grid">
        {filteredArtists.map(artist => (
          <div key={artist.id} className="artist-card">
            <img src={artist.profilePicture} alt={artist.name} />
            <div className="artist-card-info">
              <h3>{artist.name}</h3>
              <p>{artist.genre}</p>
              <Link to={`/artist/${artist.id}`} className="btn-view-profile">
                View Profile
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ArtistFeed;