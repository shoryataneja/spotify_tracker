import { Album, Music, Star, Users } from 'lucide-react';

const StatsCard = ({ stats }) => {
  const statItems = [
    { icon: Album, label: 'Albums', value: stats.totalAlbums },
    { icon: Music, label: 'Total Tracks', value: stats.totalTracks },
    { icon: Star, label: 'Avg Popularity', value: `${stats.avgPopularity}%` },
    { icon: Users, label: 'Followers', value: (stats.followers / 1000000).toFixed(1) + 'M' }
  ];

  return (
    <div className="stats-grid">
      {statItems.map((item, index) => (
        <div 
          key={index} 
          className="stat-card animate-slide-up"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <item.icon className="stat-icon" size={24} />
          <div className="stat-content">
            <div className="stat-value">{item.value}</div>
            <div className="stat-label">{item.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCard;