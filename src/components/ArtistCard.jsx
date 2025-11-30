import { Users, TrendingUp } from 'lucide-react';

const ArtistCard = ({ artist }) => {
  const formatFollowers = (count) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <div className="artist-card">
      <div className="artist-image-container">
        <img src={artist.image} alt={artist.name} className="artist-image" />
      </div>
      <div className="artist-info">
        <h2 className="artist-name">{artist.name}</h2>
        <div className="artist-stats">
          <div className="stat">
            <Users size={16} />
            <span>{formatFollowers(artist.followers)} followers</span>
          </div>
          <div className="stat">
            <TrendingUp size={16} />
            <span>{artist.popularity}% popularity</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtistCard;