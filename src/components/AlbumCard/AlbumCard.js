import React from 'react';
import './AlbumCard.css';

const AlbumCard = ({ album, onClick }) => {
  return (
    <div className="album-card" onClick={() => onClick(album)}>
      <div className="album-card-image-container">
        <img
          src={album.artworkUrl}
          alt={album.title}
          className="album-card-image"
        />
        <div className="album-card-overlay">
          <button className="album-play-button" aria-label="Play album">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </button>
        </div>
      </div>
      <div className="album-card-info">
        <h3 className="album-card-title">{album.title}</h3>
        <p className="album-card-artist">{album.artist}</p>
        {album.year && (
          <p className="album-card-year">{album.year}</p>
        )}
      </div>
    </div>
  );
};

export default AlbumCard;
