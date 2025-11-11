import { Calendar, Music, TrendingUp, Play } from 'lucide-react';

const AlbumGrid = ({ albums }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="albums-section">
      <h3 className="section-title">Albums</h3>
      <div className="albums-grid">
        {albums.map((album, index) => (
          <div 
            key={album.id} 
            className="album-card animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="album-image-container">
              <img 
                src={album.image} 
                alt={album.name} 
                className="album-image"
                loading="lazy"
              />
              <div className="album-overlay">
                <div className="popularity-badge">
                  <TrendingUp size={14} />
                  {album.popularity}%
                </div>
              </div>
              <a 
                href={album.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="play-button"
                title="Play on Spotify"
              >
                <Play size={24} fill="white" />
              </a>
            </div>
            <div className="album-info">
              <h4 className="album-name">{album.name}</h4>
              <div className="album-details">
                <div className="album-detail">
                  <Calendar size={14} />
                  <span>{formatDate(album.release_date)}</span>
                </div>
                <div className="album-detail">
                  <Music size={14} />
                  <span>{album.total_tracks} tracks</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlbumGrid;