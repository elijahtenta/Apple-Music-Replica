// Music data structure for the Apple Music replica
// You can replace the placeholder audio URLs and artwork with your own files

export const musicData = {
  songs: [
    {
      id: 1,
      title: "Nokia",
      artist: "Drake",
      album: "Scorpion",
      duration: 185,
      trackNumber: 1,
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      artworkUrl: "https://via.placeholder.com/300x300/fc3c44/ffffff?text=Scorpion"
    },
    {
      id: 2,
      title: "All The Way",
      artist: "Lil Wayne",
      album: "Tha Carter V",
      duration: 243,
      trackNumber: 2,
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
      artworkUrl: "https://via.placeholder.com/300x300/bf5af2/ffffff?text=Tha+Carter+V"
    },
    {
      id: 3,
      title: "Luther",
      artist: "Eminem",
      album: "The Marshall Mathers LP",
      duration: 267,
      trackNumber: 3,
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      artworkUrl: "https://via.placeholder.com/300x300/fa2d48/ffffff?text=MMLP"
    },
    {
      id: 4,
      title: "Somebody Loves Me",
      artist: "Jay-Z",
      album: "The Blueprint",
      duration: 225,
      trackNumber: 4,
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
      artworkUrl: "https://via.placeholder.com/300x300/af52de/ffffff?text=Blueprint"
    },
    {
      id: 5,
      title: "The Way You Do",
      artist: "Kanye West",
      album: "The Life of Pablo",
      duration: 198,
      trackNumber: 5,
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
      artworkUrl: "https://via.placeholder.com/300x300/fc3c44/ffffff?text=TLOP"
    },
    {
      id: 6,
      title: "In Da Club",
      artist: "50 Cent",
      album: "Get Rich or Die Tryin'",
      duration: 212,
      trackNumber: 6,
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
      artworkUrl: "https://via.placeholder.com/300x300/bf5af2/ffffff?text=GRODT"
    },
    {
      id: 7,
      title: "Astroworld",
      artist: "Travis Scott",
      album: "Astroworld",
      duration: 234,
      trackNumber: 1,
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
      artworkUrl: "https://via.placeholder.com/300x300/fa2d48/ffffff?text=Astroworld"
    },
    {
      id: 8,
      title: "Views",
      artist: "Drake",
      album: "Views",
      duration: 256,
      trackNumber: 1,
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
      artworkUrl: "https://via.placeholder.com/300x300/af52de/ffffff?text=Views"
    },
    {
      id: 9,
      title: "Take Care",
      artist: "Drake",
      album: "Take Care",
      duration: 278,
      trackNumber: 1,
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
      artworkUrl: "https://via.placeholder.com/300x300/fc3c44/ffffff?text=Take+Care"
    }
  ],

  albums: [
    {
      id: 1,
      title: "The Life of Pablo",
      artist: "Kanye West",
      year: 2016,
      artworkUrl: "https://via.placeholder.com/300x300/fc3c44/ffffff?text=TLOP",
      trackCount: 12
    },
    {
      id: 2,
      title: "Astroworld",
      artist: "Travis Scott",
      year: 2018,
      artworkUrl: "https://via.placeholder.com/300x300/fa2d48/ffffff?text=Astroworld",
      trackCount: 17
    },
    {
      id: 3,
      title: "Scorpion",
      artist: "Drake",
      year: 2018,
      artworkUrl: "https://via.placeholder.com/300x300/bf5af2/ffffff?text=Scorpion",
      trackCount: 25
    },
    {
      id: 4,
      title: "Views",
      artist: "Drake",
      year: 2016,
      artworkUrl: "https://via.placeholder.com/300x300/af52de/ffffff?text=Views",
      trackCount: 20
    },
    {
      id: 5,
      title: "Take Care",
      artist: "Drake",
      year: 2011,
      artworkUrl: "https://via.placeholder.com/300x300/fc3c44/ffffff?text=Take+Care",
      trackCount: 18
    }
  ],

  artists: [
    {
      id: 1,
      name: "Drake",
      imageUrl: "https://via.placeholder.com/300x300/fc3c44/ffffff?text=Drake",
      genre: "Hip-Hop"
    },
    {
      id: 2,
      name: "Lil Wayne",
      imageUrl: "https://via.placeholder.com/300x300/bf5af2/ffffff?text=Lil+Wayne",
      genre: "Hip-Hop"
    },
    {
      id: 3,
      name: "Eminem",
      imageUrl: "https://via.placeholder.com/300x300/fa2d48/ffffff?text=Eminem",
      genre: "Hip-Hop"
    },
    {
      id: 4,
      name: "Jay-Z",
      imageUrl: "https://via.placeholder.com/300x300/af52de/ffffff?text=Jay-Z",
      genre: "Hip-Hop"
    },
    {
      id: 5,
      name: "Kanye West",
      imageUrl: "https://via.placeholder.com/300x300/fc3c44/ffffff?text=Kanye",
      genre: "Hip-Hop"
    },
    {
      id: 6,
      name: "50 Cent",
      imageUrl: "https://via.placeholder.com/300x300/bf5af2/ffffff?text=50+Cent",
      genre: "Hip-Hop"
    }
  ]
};

// Helper function to get all songs
export const getAllSongs = () => musicData.songs;

// Helper function to get songs by artist
export const getSongsByArtist = (artistName) => {
  return musicData.songs.filter(song => song.artist === artistName);
};

// Helper function to get songs by album
export const getSongsByAlbum = (albumTitle) => {
  return musicData.songs.filter(song => song.album === albumTitle);
};

// Helper function to get all albums
export const getAllAlbums = () => musicData.albums;

// Helper function to get all artists
export const getAllArtists = () => musicData.artists;
