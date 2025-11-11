import { useState } from 'react';
import { Settings, Eye, EyeOff } from 'lucide-react';

const ApiConfig = ({ onConfigSave }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [config, setConfig] = useState({
    clientId: '',
    clientSecret: ''
  });

  const handleSave = () => {
    localStorage.setItem('spotify_config', JSON.stringify(config));
    onConfigSave(config);
    setIsOpen(false);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="config-button"
        title="Configure Spotify API"
      >
        <Settings size={20} />
      </button>

      {isOpen && (
        <div className="config-modal">
          <div className="config-content">
            <h3>Spotify API Configuration</h3>
            <p>Get your credentials from <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener noreferrer">Spotify Developer Dashboard</a></p>
            
            <div className="config-field">
              <label>Client ID:</label>
              <input
                type="text"
                value={config.clientId}
                onChange={(e) => setConfig({...config, clientId: e.target.value})}
                placeholder="Your Spotify Client ID"
              />
            </div>

            <div className="config-field">
              <label>Client Secret:</label>
              <div className="secret-input">
                <input
                  type={showSecret ? 'text' : 'password'}
                  value={config.clientSecret}
                  onChange={(e) => setConfig({...config, clientSecret: e.target.value})}
                  placeholder="Your Spotify Client Secret"
                />
                <button 
                  type="button"
                  onClick={() => setShowSecret(!showSecret)}
                  className="toggle-secret"
                >
                  {showSecret ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="config-actions">
              <button onClick={() => setIsOpen(false)} className="cancel-btn">Cancel</button>
              <button onClick={handleSave} className="save-btn">Save</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ApiConfig;