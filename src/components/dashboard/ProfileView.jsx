import React, { useState, useRef } from 'react';
import PublicCalendar from './PublicCalendar';
import '../../style.css';

// --- SVG Icon Components ---
const SpotifyIcon = () => (<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 11.5c1.5 0 3 .5 4.5 1.5"></path><path d="M9 15c2 1 4 1 6 0"></path><path d="M7 8.5c2-1 4-1.5 6-1.5"></path></svg>);
const InstagramIcon = () => (<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>);
const TikTokIcon = () => (<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8.5c-2.76 0-5 2.24-5 5v8.5a3.5 3.5 0 1 0 3.5-3.5H15"></path></svg>);

// Initial data for the artist profile
const initialArtistData = {
  id: 'mpintjii_the_goat',
  name: 'Mpintjii_The Goat',
  genre: 'Amapiano & Afro-Tech',
  bio: 'An independent artist from the Vaal Triangle, blending soulful Amapiano rhythms with the driving energy of Afro-Tech. Known for dynamic live performances and a unique sound that captivates audiences.',
  profilePicture: 'https://via.placeholder.com/150',
  bannerPicture: 'https://via.placeholder.com/1200x400?text=Live+Performance',
  stats: { gigs: 78, followers: '12k' },
  socialLinks: { spotify: '#', instagram: '#', tiktok: '#' },
  topTracks: [
    { title: 'Vaal River Groove', duration: '3:45', audioSrc: 'https://cdn.pixabay.com/download/audio/2022/11/22/audio_72022340d1.mp3' },
    { title: 'Midnight Tech', duration: '4:15', audioSrc: 'https://cdn.pixabay.com/download/audio/2022/08/04/audio_2d0087263c.mp3' },
  ],
  portfolio: [
    'https://via.placeholder.com/300x300?text=Live+Show',
    'https://via.placeholder.com/300x300?text=Studio+Session',
    'https://via.placeholder.com/300x300?text=Photoshoot',
  ]
};

function ProfileView() {
  const [artistData] = useState(initialArtistData);
  const [activeTab, setActiveTab] = useState('about');
  const [playingTrack, setPlayingTrack] = useState(null);
  const audioRef = useRef(null);

  const handleCopyLink = () => {
    const profileUrl = `${window.location.origin}/artist/${artistData.id}`;
    navigator.clipboard.writeText(profileUrl);
    alert(`Profile link copied: ${profileUrl}`);
  };

  const playPreview = (track) => {
    if (audioRef.current) {
      if (playingTrack?.title === track.title) {
        audioRef.current.pause();
        setPlayingTrack(null);
      } else {
        audioRef.current.src = track.audioSrc;
        audioRef.current.play();
        setPlayingTrack(track);
      }
    }
  };

  return (
    <div className="dashboard-page profile-spotlight">
      <audio ref={audioRef} onEnded={() => setPlayingTrack(null)} />

      <div className="profile-banner">
        <img src={artistData.bannerPicture} alt="Artist Banner" className="banner-img" />
        <div className="profile-picture-spotlight">
          <img src={artistData.profilePicture} alt="Artist Profile" />
        </div>
      </div>

      <div className="profile-main-info">
        <h1>{artistData.name}</h1>
        <p className="profile-genre">{artistData.genre}</p>
        <div className="profile-stats">
          <span><strong>{artistData.stats.gigs}</strong> Gigs Played</span>
          <div className="followers-stat">
            <span><strong>{artistData.stats.followers}</strong> Followers</span>
            <span className="tooltip">Combined followers from all linked platforms</span>
          </div>
        </div>
        <div className="profile-socials">
          <a href={artistData.socialLinks.spotify} target="_blank" rel="noopener noreferrer"><SpotifyIcon /></a>
          <a href={artistData.socialLinks.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon /></a>
          <a href={artistData.socialLinks.tiktok} target="_blank" rel="noopener noreferrer"><TikTokIcon /></a>
        </div>
        <div className="profile-main-actions">
          <button className="btn-book">Request Booking</button>
          <button className="btn-copy-link" onClick={handleCopyLink}>Copy Link</button>
        </div>
      </div>

      <div className="profile-tabs">
        <button onClick={() => setActiveTab('about')} className={activeTab === 'about' ? 'active' : ''}>About</button>
        <button onClick={() => setActiveTab('portfolio')} className={activeTab === 'portfolio' ? 'active' : ''}>Portfolio</button>
        <button onClick={() => setActiveTab('calendar')} className={activeTab === 'calendar' ? 'active' : ''}>Calendar</button>
      </div>

      <div className="profile-tab-content">
        {activeTab === 'about' && (
          <div className="about-tab">
            <h3>About Me</h3>
            <p>{artistData.bio}</p>
            <div className="top-tracks">
              <h3>Top Tracks</h3>
              <ul>
                {artistData.topTracks.map(track => (
                  <li key={track.title} onClick={() => playPreview(track)}>
                    <button className="play-btn">{playingTrack?.title === track.title ? '❚❚' : '▶'}</button>
                    <div className="track-info">
                      <strong>{track.title}</strong>
                      <span>{track.duration}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        {activeTab === 'portfolio' && (
          <div className="portfolio-tab">
            <div className="gallery-grid">
              {artistData.portfolio.map((image, index) => (
                <div key={index} className="gallery-item"><img src={image} alt={`Portfolio item ${index + 1}`} /></div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'calendar' && (
          <div className="calendar-tab">
            <h3>Public Availability</h3>
            <PublicCalendar />
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfileView;