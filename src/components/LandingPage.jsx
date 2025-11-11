import { Music, Search, TrendingUp, Users, Album } from 'lucide-react';

const LandingPage = ({ onGetStarted }) => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="landing-page">
      <nav className="navbar">
        <div className="navbar-content">
          <div className="navbar-brand">
            <Music size={28} />
            <span>Spotify Tracker</span>
          </div>
          <div className="navbar-links">
            <button onClick={() => scrollToSection('features')}>Features</button>
            <button onClick={() => scrollToSection('how-it-works')}>How It Works</button>
            <button onClick={onGetStarted} className="nav-cta">Get Started</button>
          </div>
        </div>
      </nav>

      <div className="landing-hero">
        <div className="hero-content">
          <div className="hero-icon">
            <Music size={80} />
          </div>
          <h1 className="hero-title">Spotify Tracker</h1>
          <p className="hero-subtitle">
            Discover your favorite artists, explore their albums, and dive deep into music statistics
          </p>
          <button onClick={onGetStarted} className="cta-button">
            <Search size={20} />
            Start Exploring
          </button>
        </div>
      </div>

      <div id="features" className="features-section">
        <h2 className="features-title">What You Can Do</h2>
        <div className="features-grid">
          <div className="feature-card" onClick={onGetStarted}>
            <div className="feature-icon">
              <Search size={32} />
            </div>
            <h3>Search Artists</h3>
            <p>Find any artist instantly and explore their complete discography</p>
          </div>
          
          <div className="feature-card" onClick={onGetStarted}>
            <div className="feature-icon">
              <Album size={32} />
            </div>
            <h3>Browse Albums</h3>
            <p>Discover albums with beautiful artwork and detailed information</p>
          </div>
          
          <div className="feature-card" onClick={onGetStarted}>
            <div className="feature-icon">
              <TrendingUp size={32} />
            </div>
            <h3>View Statistics</h3>
            <p>Get insights into popularity, track counts, and more</p>
          </div>
          
          <div className="feature-card" onClick={onGetStarted}>
            <div className="feature-icon">
              <Users size={32} />
            </div>
            <h3>Follower Insights</h3>
            <p>See how popular artists are with real follower data</p>
          </div>
        </div>
      </div>

      <div id="how-it-works" className="about-section">
        <h2 className="about-title">How It Works</h2>
        <div className="about-steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Search</h3>
            <p>Enter any artist name in the search bar</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Explore</h3>
            <p>View artist details, albums, and statistics</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Listen</h3>
            <p>Click play on any album to open it in Spotify</p>
          </div>
        </div>
      </div>

      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-brand">
              <Music size={32} />
              <h3>Spotify Tracker</h3>
            </div>
            <p className="footer-description">
              Discover and explore your favorite artists with real-time data from Spotify.
            </p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><button onClick={() => scrollToSection('features')}>Features</button></li>
              <li><button onClick={() => scrollToSection('how-it-works')}>How It Works</button></li>
              <li><button onClick={onGetStarted}>Get Started</button></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Resources</h4>
            <ul>
              <li><a href="https://developer.spotify.com/" target="_blank" rel="noopener noreferrer">Spotify API</a></li>
              <li><a href="https://www.spotify.com/" target="_blank" rel="noopener noreferrer">Spotify</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Connect</h4>
            <ul>
              <li><a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Spotify Tracker. Powered by Spotify Web API.</p>
          <p className="footer-note">This app uses Spotify's API to fetch real-time music data</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;