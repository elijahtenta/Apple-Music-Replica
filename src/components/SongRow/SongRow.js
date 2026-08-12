import React from 'react';
import { formatTime } from '../../utils/audioUtils';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import './SongRow.css';

const SongRow = ({ song, index, onPlay }) => {
  const { currentTrack, isPlaying } = useAudioPlayer();
  const isCurrentTrack = currentTrack?.id === song.id;

  return (
    <div
      className={`song-row ${isCurrentTrack ? 'active' : ''}`}
      onClick={() => onPlay(song)}
    >
      <div className="song-row-index">
        {isCurrentTrack && isPlaying ? (
          <div className="song-row-playing-indicator">
            <span></span>
            <span></span>
            <span></span>
          </div>
        ) : (
          <span className="song-row-number">{index + 1}</span>
        )}
      </div>

      <div className="song-row-artwork">
        <img src={song.artworkUrl} alt={song.title} />
        <div className="song-row-play-overlay">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            {isCurrentTrack && isPlaying ? (
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
            ) : (
              <path d="M8 5v14l11-7z"/>
            )}
          </svg>
        </div>
      </div>

      <div className="song-row-info">
        <div className="song-row-title">{song.title}</div>
        <div className="song-row-artist">{song.artist}</div>
      </div>

      <div className="song-row-album">{song.album}</div>

      <div className="song-row-duration">{formatTime(song.duration)}</div>
    </div>
  );
};

export default SongRow;
