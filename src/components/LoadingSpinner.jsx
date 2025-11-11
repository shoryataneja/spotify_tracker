import { Music } from 'lucide-react';

const LoadingSpinner = ({ message = "Searching for artist..." }) => {
  return (
    <div className="loading-container">
      <div className="loading-spinner">
        <Music className="loading-icon animate-pulse" size={48} />
      </div>
      <p className="loading-message">{message}</p>
      <div className="loading-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
};

export default LoadingSpinner;