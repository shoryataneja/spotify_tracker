import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

const SearchBar = ({ onSearch, loading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-form animate-slide-up">
      <div className="search-container">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search artists: Taylor Swift, Billie Eilish, Drake, Ed Sheeran..."
          className="search-input"
          disabled={loading}
          autoComplete="off"
        />
        <button type="submit" disabled={loading || !query.trim()} className="search-button">
          {loading ? (
            <>
              <Loader2 className="spinner" size={20} />
              <span>Searching...</span>
            </>
          ) : (
            <>
              <Search size={20} />
              <span>Search</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default SearchBar;