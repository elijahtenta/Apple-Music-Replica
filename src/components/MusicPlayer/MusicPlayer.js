import React from 'react';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import ProgressBar from './ProgressBar';
import VolumeControl from './VolumeControl';
import './MusicPlayer.css';

const MusicPlayer = () => {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isShuffled,
    repeatMode,
    togglePlay,
    playNext,
    playPrevious,
    seekTo,
    toggleShuffle,
    toggleRepeat,
    changeVolume,
    toggleMute,
  } = useAudioPlayer();

  if (!currentTrack) {
    return null;
  }

  const getRepeatIcon = () => {
    if (repeatMode === 'one') {
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4zm-4-2V9h-1l-2 1v1h1.5v4H13z"/>
        </svg>
      );
    }
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
      </svg>
    );
  };

  return (
    <div className="music-player">
      <div className="player-left">
        {currentTrack.artworkUrl && (
          <img
            src={currentTrack.artworkUrl}
            alt={currentTrack.title}
            className="player-artwork"
          />
        )}
        <div className="player-track-info">
          <div className="player-track-title">{currentTrack.title}</div>
          <div className="player-track-artist">{currentTrack.artist}</div>
        </div>
      </div>

      <div className="player-center">
        <div className="player-controls">
          <button
            className={`control-button ${isShuffled ? 'active' : ''}`}
            onClick={toggleShuffle}
            aria-label="Shuffle"
            title="Shuffle"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>
            </svg>
          </button>

          <button
            className="control-button"
            onClick={playPrevious}
            aria-label="Previous"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
            </svg>
          </button>

          <button
            className="control-button play-pause-button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
              </svg>
            ) : (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </button>

          <button
            className="control-button"
            onClick={playNext}
            aria-label="Next"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
            </svg>
          </button>

          <button
            className={`control-button ${repeatMode !== 'off' ? 'active' : ''}`}
            onClick={toggleRepeat}
            aria-label={`Repeat: ${repeatMode}`}
            title={`Repeat: ${repeatMode}`}
          >
            {getRepeatIcon()}
          </button>
        </div>

        <ProgressBar
          currentTime={currentTime}
          duration={duration}
          onSeek={seekTo}
        />
      </div>

      <div className="player-right">
        <VolumeControl
          volume={volume}
          isMuted={isMuted}
          onVolumeChange={changeVolume}
          onMuteToggle={toggleMute}
        />
      </div>
    </div>
  );
};

export default MusicPlayer;
