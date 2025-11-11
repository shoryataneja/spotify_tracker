// Mock Spotify API service
const mockArtists = {
  'taylor swift': {
    id: '06HL4z0CvFAxyc27GXpf02',
    name: 'Taylor Swift',
    followers: 74000000,
    popularity: 100,
    image: 'https://i.scdn.co/image/ab6761610000e5eb859e4c14fa59296c8649e0e4',
    albums: [
      {
        id: '1',
        name: 'Midnights',
        release_date: '2022-10-21',
        total_tracks: 13,
        image: 'https://i.scdn.co/image/ab67616d0000b273bb54dde68cd23e2a268ae0f5',
        url: 'https://open.spotify.com/album/151w1FgRZfnKZA9FEw2yPs',
        type: 'album',
        popularity: 95
      },
      {
        id: '2',
        name: 'folklore',
        release_date: '2020-07-24',
        total_tracks: 16,
        image: 'https://i.scdn.co/image/ab67616d0000b273195f7c2d8aa2e89c3c2c2b8c',
        url: 'https://open.spotify.com/album/2fenSS68JI1h4Fo296JfGr',
        type: 'album',
        popularity: 92
      },
      {
        id: '3',
        name: '1989 (Taylor\'s Version)',
        release_date: '2023-10-27',
        total_tracks: 21,
        image: 'https://i.scdn.co/image/ab67616d0000b273904445d70d04eb24d6bb79ac',
        url: 'https://open.spotify.com/album/1o59UpKw81iHR0HPiSkJR0',
        type: 'album',
        popularity: 89
      }
    ]
  },
  'the weeknd': {
    id: '1Xyo4u8uXC1ZmMpatF05PJ',
    name: 'The Weeknd',
    followers: 45000000,
    popularity: 98,
    image: 'https://i.scdn.co/image/ab6761610000e5eb214f3cf1cbe7139c1e26ffbb',
    albums: [
      {
        id: '4',
        name: 'After Hours',
        release_date: '2020-03-20',
        total_tracks: 14,
        image: 'https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36',
        url: 'https://open.spotify.com/album/4yP0hdKOZPNshxUOjY0cZj',
        type: 'album',
        popularity: 94
      },
      {
        id: '5',
        name: 'Dawn FM',
        release_date: '2022-01-07',
        total_tracks: 16,
        image: 'https://i.scdn.co/image/ab67616d0000b2734ab2520c2c77a1d66b9ee21d',
        url: 'https://open.spotify.com/album/2nLOHgzXzwFEpl62zAgCEC',
        type: 'album',
        popularity: 88
      }
    ]
  },
  'billie eilish': {
    id: '6qqNVTkY8uBg9cP3Jd8DAH',
    name: 'Billie Eilish',
    followers: 42000000,
    popularity: 96,
    image: 'https://i.scdn.co/image/ab6761610000e5eb4a21b4760d2ecb7b0dcdc8da',
    albums: [
      {
        id: '6',
        name: 'Happier Than Ever',
        release_date: '2021-07-30',
        total_tracks: 16,
        image: 'https://i.scdn.co/image/ab67616d0000b273732054c0e1bb6c4e3c0c3c3c',
        url: 'https://open.spotify.com/album/0JGOiO34nwfUdDrD612dOp',
        type: 'album',
        popularity: 91
      },
      {
        id: '7',
        name: 'When We All Fall Asleep, Where Do We Go?',
        release_date: '2019-03-29',
        total_tracks: 14,
        image: 'https://i.scdn.co/image/ab67616d0000b273a9f6c04ba168640b48aa5795',
        url: 'https://open.spotify.com/album/0S0KGZnfBGSIssfF54WSJh',
        type: 'album',
        popularity: 93
      }
    ]
  },
  'dua lipa': {
    id: '6M2wZ9GZgrQXHCFfjv46we',
    name: 'Dua Lipa',
    followers: 38000000,
    popularity: 94,
    image: 'https://i.scdn.co/image/ab6761610000e5ebf8349dfb619a7f842242de77',
    albums: [
      {
        id: '8',
        name: 'Future Nostalgia',
        release_date: '2020-03-27',
        total_tracks: 11,
        image: 'https://i.scdn.co/image/ab67616d0000b273c9b6ce9e1b98d59c5b6d8b5c',
        url: 'https://open.spotify.com/album/7fJJK56U9fHixgO0HQkhtI',
        type: 'album',
        popularity: 96
      },
      {
        id: '9',
        name: 'Dua Lipa',
        release_date: '2017-06-02',
        total_tracks: 17,
        image: 'https://i.scdn.co/image/ab67616d0000b273d42a27db3286b58553da8858',
        url: 'https://open.spotify.com/album/6trNtQUgC8cgbWcqoMYkOR',
        type: 'album',
        popularity: 87
      }
    ]
  },
  'ariana grande': {
    id: '66CXWjxzNUsdJxJ2JdwvnR',
    name: 'Ariana Grande',
    followers: 51000000,
    popularity: 97,
    image: 'https://i.scdn.co/image/ab6761610000e5eb40b5c07ab77b6b1a9075fdc0',
    albums: [
      {
        id: '10',
        name: 'positions',
        release_date: '2020-10-30',
        total_tracks: 14,
        image: 'https://i.scdn.co/image/ab67616d0000b273ca2d943bb2ec4fb1e9f446fc',
        url: 'https://open.spotify.com/album/3euz4vS7ezKGnNSwgyvKcd',
        type: 'album',
        popularity: 89
      },
      {
        id: '11',
        name: 'thank u, next',
        release_date: '2019-02-08',
        total_tracks: 12,
        image: 'https://i.scdn.co/image/ab67616d0000b2738b58d20f1b77295730db15b4',
        url: 'https://open.spotify.com/album/2fYhqwDWXjbpjaIJPEfKFw',
        type: 'album',
        popularity: 92
      }
    ]
  },
  'ed sheeran': {
    id: '6eUKZXaKkcviH0Ku9w2n3V',
    name: 'Ed Sheeran',
    followers: 47000000,
    popularity: 95,
    image: 'https://i.scdn.co/image/ab6761610000e5eb12a2ef0d7ed3a62ee4b3cef0',
    albums: [
      {
        id: '12',
        name: '÷ (Divide)',
        release_date: '2017-03-03',
        total_tracks: 16,
        image: 'https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96',
        url: 'https://open.spotify.com/album/3T4tUhGYeRNVUGevb0wThu',
        type: 'album',
        popularity: 93
      }
    ]
  },
  'drake': {
    id: '3TVXtAsR1Inumwj472S9r4',
    name: 'Drake',
    followers: 52000000,
    popularity: 98,
    image: 'https://i.scdn.co/image/ab6761610000e5eb4293385d324db8558179afd9',
    albums: [
      {
        id: '13',
        name: 'Certified Lover Boy',
        release_date: '2021-09-03',
        total_tracks: 21,
        image: 'https://i.scdn.co/image/ab67616d0000b273cd945b4e3de57edd28481a3f',
        url: 'https://open.spotify.com/album/3SpBlxme9WbeQdI9kx7KAV',
        type: 'album',
        popularity: 91
      }
    ]
  }
};

// Get default featured artist
export const getDefaultArtist = () => {
  return mockArtists['taylor swift'];
};

export const searchArtist = async (artistName) => {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const normalizedQuery = artistName.toLowerCase().trim();
  
  // Direct match first
  if (mockArtists[normalizedQuery]) {
    return mockArtists[normalizedQuery];
  }
  
  // Fuzzy search - check if query is contained in any artist name
  for (const [key, artist] of Object.entries(mockArtists)) {
    if (key.includes(normalizedQuery) || normalizedQuery.includes(key.split(' ')[0])) {
      return artist;
    }
  }
  
  // Partial name matching
  for (const [key, artist] of Object.entries(mockArtists)) {
    const artistWords = key.split(' ');
    const queryWords = normalizedQuery.split(' ');
    
    for (const queryWord of queryWords) {
      for (const artistWord of artistWords) {
        if (artistWord.startsWith(queryWord) || queryWord.startsWith(artistWord)) {
          return artist;
        }
      }
    }
  }
  
  throw new Error(`Artist "${artistName}" not found. Try: Taylor Swift, The Weeknd, Billie Eilish, Dua Lipa, Ariana Grande, Ed Sheeran, or Drake`);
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