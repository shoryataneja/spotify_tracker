import { Search, Music } from 'lucide-react';

const EmptyState = () => {
  return (
    <div className="empty-state animate-fade-in">
      <div className="empty-content">
        <Music size={64} className="empty-icon" />
        <h2>Start Searching</h2>
        <p>Search for any artist to explore their music, albums, and statistics</p>
        <div className="search-suggestions">
          <span>Try searching for:</span>
          <div className="suggestion-tags">
            <span className="tag">Taylor Swift</span>
            <span className="tag">Billie Eilish</span>
            <span className="tag">Drake</span>
            <span className="tag">Ed Sheeran</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;