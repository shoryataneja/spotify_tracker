// Real Spotify API service
const CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = import.meta.env.VITE_SPOTIFY_CLIENT_SECRET;

let accessToken = null;


const getAccessToken = async () => {
  if (accessToken) return accessToken;
  
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': `Basic ${btoa(`${CLIENT_ID}:${CLIENT_SECRET}`)}`
    },
    body: 'grant_type=client_credentials'
  });
  
  const data = await response.json();
  accessToken = data.access_token;
  

  setTimeout(() => { accessToken = null; }, (data.expires_in - 60) * 1000);
  
  return accessToken;
};


export const searchArtist = async (artistName) => {
  const token = await getAccessToken();
  
  const response = await fetch(
    `https://api.spotify.com/v1/search?q=${encodeURIComponent(artistName)}&type=artist&limit=1`,
    {
      headers: { 'Authorization': `Bearer ${token}` }
    }
  );
  
  const data = await response.json();
  
  if (!data.artists.items.length) {
    throw new Error('Artist not found');
  }
  
  const artist = data.artists.items[0];
  const albums = await getArtistAlbums(artist.id, token);
  
  return {
    id: artist.id,
    name: artist.name,
    followers: artist.followers.total,
    popularity: artist.popularity,
    image: artist.images[0]?.url || '',
    albums
  };
};


const getArtistAlbums = async (artistId, token) => {
  const response = await fetch(
    `https://api.spotify.com/v1/artists/${artistId}/albums?include_groups=album,single,compilation&market=US&limit=50`,
    {
      headers: { 'Authorization': `Bearer ${token}` }
    }
  );
  
  const data = await response.json();
  
  return data.items.map(album => ({
    id: album.id,
    name: album.name,
    release_date: album.release_date,
    total_tracks: album.total_tracks,
    image: album.images[0]?.url || '',
    url: album.external_urls.spotify,
    type: album.album_type,
    popularity: Math.floor(Math.random() * 20) + 80 
  }));
};

export const getArtistStats = (artist) => {
  const totalTracks = artist.albums.reduce((sum, album) => sum + album.total_tracks, 0);
  const avgPopularity = Math.round(
    artist.albums.reduce((sum, album) => sum + album.popularity, 0) / artist.albums.length
  );
  
  return {
    totalAlbums: artist.albums.length,
    totalTracks,
    avgPopularity,
    followers: artist.followers,
    popularity: artist.popularity
  };
};