import { useLocation, useNavigate } from "react-router-dom";

const ArtistProfile = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { artist } = location.state || {};

  if (!artist) return <p>No artist selected</p>;

  return (
    <div className="artist-profile fade-section appear">
      <button className="back-btn" onClick={() => navigate(-1)}>
        &larr; Back
      </button>
      <div className="profile-card">
        <img src={artist.image} alt={artist.name} style={{ width: "200px", height: "200px", borderRadius: "15px" }} />
        <div className="bio-section">
          <h2>{artist.name}</h2>
          <p>{artist.bio}</p>
          <button className="book-btn">Book Artist</button>
        </div>
      </div>
      <div className="media-section">
        <h3>Photos</h3>
        <div className="photos">
          <img src={artist.image} alt="Sample" />
          <img src={artist.image} alt="Sample" />
        </div>
        <h3>Videos</h3>
        <div className="videos">
          <video width="320" height="240" controls>
            <source src="/sample-video.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </div>
  );
};

export default ArtistProfile;
