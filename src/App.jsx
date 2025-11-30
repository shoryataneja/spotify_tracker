import { useState, useEffect } from 'react';
import { Music } from 'lucide-react';

// Component imports
import SearchBar from './components/SearchBar';
import ArtistCard from './components/ArtistCard';
import StatsCard from './components/StatsCard';
import AlbumGrid from './components/AlbumGrid';
import LoadingSpinner from './components/LoadingSpinner';
import LandingPage from './components/LandingPage';
import SEOHead from './components/SEOHead';
import EmptyState from './components/EmptyState';
import NoResults from './components/NoResults';
import { useSpotifyApi } from './hooks/useSpotifyApi';
import { useAccessibility } from './components/AccessibilityProvider';
import { analytics } from './utils/analytics';
import './App.css';
import './components/EmptyState.css';

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [hasSearched, setHasSearched] = useState(false);
  const [lastSearchQuery, setLastSearchQuery] = useState('');
  const { artist, loading, error, stats, searchForArtist } = useSpotifyApi();
  const { announce } = useAccessibility();

  useEffect(() => {
    analytics.trackPageView(showLanding ? 'landing' : 'app');
  }, [showLanding]);

  const handleGetStarted = (artistName = '') => {
    setShowLanding(false);
    analytics.trackPageView('app');
    announce('Navigated to search page');
    if (artistName) {
      searchForArtist(artistName);
    }
  };

  const handleSearch = (query) => {
    setHasSearched(true);
    setLastSearchQuery(query);
    analytics.trackSearch(query, artist ? 1 : 0);
    searchForArtist(query);
  };

  if (showLanding) {
    return (
      <div className="app">
        <SEOHead 
          title="Spotify Tracker - Discover Artists & Albums"
          description="Explore your favorite artists, discover their complete discography, and dive deep into music statistics with real-time Spotify data."
        />
        <LandingPage onGetStarted={handleGetStarted} />
      </div>
    );
  }

  return (
    <div className="app">
      <SEOHead 
        title={artist ? `${artist.name} - Spotify Tracker` : 'Spotify Tracker - Search Artists'}
        description={artist ? `Explore ${artist.name}'s complete discography and music statistics.` : 'Search for any artist and explore their albums, statistics, and more with Spotify Tracker.'}
      />
      <nav className="navbar">
        <div className="navbar-content">
          <div className="navbar-brand" onClick={() => setShowLanding(true)} style={{ cursor: 'pointer' }}>
            <Music size={28} />
            <span>Spotify Tracker</span>
          </div>
          <div className="navbar-links">
            <button onClick={() => setShowLanding(true)}>Home</button>
          </div>
        </div>
      </nav>

      <header className="app-header">
        <div className="header-content">
          <Music className="app-icon" size={32} />
          <h1 className="app-title">Spotify Tracker</h1>
          <p className="app-subtitle">Discover artist albums and statistics</p>
        </div>
      </header>

      <main id="main-content" className="main-content">
        <SearchBar onSearch={handleSearch} loading={loading} />
        
        {loading && <LoadingSpinner />}
        
        {!loading && !hasSearched && <EmptyState />}
        
        {!loading && hasSearched && error && <NoResults searchQuery={lastSearchQuery} />}
        
        {!loading && hasSearched && artist && (
          <div className="results animate-fade-in">
            <ArtistCard artist={artist} />
            {stats && <StatsCard stats={stats} />}
            <AlbumGrid albums={artist.albums} />
          </div>
        )}
      </main>
      
      <footer className="app-footer">
        <p>Powered by Spotify Web API</p>
      </footer>
    </div>
  );
}

export default App
