import { useState, useCallback, useEffect } from 'react';
import { spotifyApi, SpotifyApiError } from '../services/secureSpotifyApi';

// Custom hook for Spotify API integration with fallback to mock data
import { getDefaultArtist, searchArtist as mockSearchArtist, getArtistStats as mockGetArtistStats } from '../services/mockSpotifyApi';
import { analytics } from '../utils/analytics';

export const useSpotifyApi = () => {
  const [artist, setArtist] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  


  const searchForArtist = useCallback(async (artistName) => {
    if (!artistName?.trim()) return;
    
    setLoading(true);
    setError(null);
    const startTime = Date.now();
    
    try {
      // Try secure API first
      const artistData = await spotifyApi.searchArtist(artistName);
      setArtist(artistData);
      
      analytics.trackApiCall('search_artist', Date.now() - startTime, true);
      analytics.trackArtistView(artistData.name, artistData.id);
    } catch (err) {
      // Fallback to mock API
      try {
        const mockArtistData = await mockSearchArtist(artistName);
        setArtist(mockArtistData);
        
        analytics.trackApiCall('search_artist_mock', Date.now() - startTime, true);
        analytics.trackArtistView(mockArtistData.name, mockArtistData.id);
      } catch (mockErr) {
        const errorMessage = mockErr.message || 'Artist not found';
        setError(errorMessage);
        setArtist(null);
        
        analytics.trackApiCall('search_artist', Date.now() - startTime, false);
        analytics.trackError(errorMessage, 'ARTIST_NOT_FOUND');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const stats = artist ? (mockGetArtistStats(artist) || spotifyApi.getArtistStats(artist)) : null;

  return {
    artist,
    loading,
    error,
    stats,
    searchForArtist
  };
};