import React from 'react';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { getAllSongs, getAllAlbums } from '../../data/musicData';
import AlbumCard from '../AlbumCard/AlbumCard';
import SongRow from '../SongRow/SongRow';
import './MainContent.css';

const MainContent = ({ activeSection }) => {
  const { playTrack } = useAudioPlayer();
  const songs = getAllSongs();
  const albums = getAllAlbums();

  const handlePlaySong = (song) => {
    playTrack(song, songs);
  };

  const handlePlayAlbum = (album) => {
    const albumSongs = songs.filter(s => s.album === album.title);
    if (albumSongs.length > 0) {
      playTrack(albumSongs[0], albumSongs);
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'listen-now':
        return (
          <>
            <section className="content-section">
              <h2 className="section-title">Trending Music</h2>
              <div className="songs-list">
                {songs.slice(0, 5).map((song, index) => (
                  <SongRow
                    key={song.id}
                    song={song}
                    index={index}
                    onPlay={handlePlaySong}
                  />
                ))}
              </div>
            </section>

            <section className="content-section">
              <h2 className="section-title">Top Albums</h2>
              <div className="albums-grid">
                {albums.map(album => (
                  <AlbumCard
                    key={album.id}
                    album={album}
                    onClick={handlePlayAlbum}
                  />
                ))}
              </div>
            </section>
          </>
        );

      case 'browse':
        return (
          <>
            <section className="content-section">
              <h2 className="section-title">All Albums</h2>
              <div className="albums-grid">
                {albums.map(album => (
                  <AlbumCard
                    key={album.id}
                    album={album}
                    onClick={handlePlayAlbum}
                  />
                ))}
              </div>
            </section>
          </>
        );

      case 'library':
        return (
          <>
            <section className="content-section">
              <h2 className="section-title">All Songs</h2>
              <div className="songs-list">
                {songs.map((song, index) => (
                  <SongRow
                    key={song.id}
                    song={song}
                    index={index}
                    onPlay={handlePlaySong}
                  />
                ))}
              </div>
            </section>
          </>
        );

      case 'search':
        return (
          <section className="content-section">
            <h2 className="section-title">Search</h2>
            <p className="search-placeholder">Search functionality coming soon...</p>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="main-content">
      <div className="content-wrapper">
        {renderContent()}
      </div>
    </div>
  );
};

export default MainContent;
