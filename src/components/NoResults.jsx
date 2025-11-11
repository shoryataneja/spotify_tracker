import { SearchX } from 'lucide-react';

const NoResults = ({ searchQuery }) => {
  return (
    <div className="no-results animate-slide-up">
      <div className="no-results-content">
        <SearchX size={48} className="no-results-icon" />
        <h3>No Results Found</h3>
        <p>We couldn't find any artist matching "{searchQuery}"</p>
        <div className="search-recommendations">
          <p>Try searching for:</p>
          <div className="recommendation-list">
            <span>• Taylor Swift</span>
            <span>• Billie Eilish</span>
            <span>• Drake</span>
            <span>• Ed Sheeran</span>
            <span>• Dua Lipa</span>
            <span>• Ariana Grande</span>
            <span>• The Weeknd</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoResults;