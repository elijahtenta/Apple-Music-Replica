import React, { createContext, useContext, useState, useRef, useEffect } from 'react';

const AudioPlayerContext = createContext();

export const useAudioPlayerContext = () => {
  const context = useContext(AudioPlayerContext);
  if (!context) {
    throw new Error('useAudioPlayerContext must be used within AudioPlayerProvider');
  }
  return context;
};

export const AudioPlayerProvider = ({ children }) => {
  const audioRef = useRef(new Audio());

  // Playback state
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  // Queue and playlist state
  const [queue, setQueue] = useState([]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [originalQueue, setOriginalQueue] = useState([]);

  // Playback modes
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState('off'); // 'off', 'all', 'one'

  // Update audio element when track changes
  useEffect(() => {
    if (currentTrack) {
      audioRef.current.src = currentTrack.audioUrl;
      audioRef.current.load();

      if (isPlaying) {
        audioRef.current.play().catch(err => {
          console.error('Error playing audio:', err);
          setIsPlaying(false);
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrack]);

  // Handle play/pause state
  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play().catch(err => {
        console.error('Error playing audio:', err);
        setIsPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  // Handle volume changes
  useEffect(() => {
    audioRef.current.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  // Update current time
  useEffect(() => {
    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      handleTrackEnd();
    };

    const handleError = (e) => {
      console.error('Audio error:', e);
      setIsPlaying(false);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrackIndex, queue, repeatMode]);

  // Handle track end based on repeat mode
  const handleTrackEnd = () => {
    if (repeatMode === 'one') {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    } else if (repeatMode === 'all' && currentTrackIndex === queue.length - 1) {
      setCurrentTrackIndex(0);
      setCurrentTrack(queue[0]);
    } else if (currentTrackIndex < queue.length - 1) {
      playNext();
    } else {
      setIsPlaying(false);
    }
  };

  // Play/Pause toggle
  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  // Play specific track
  const playTrack = (track, trackQueue = null) => {
    if (trackQueue) {
      setQueue(trackQueue);
      setOriginalQueue(trackQueue);
      const index = trackQueue.findIndex(t => t.id === track.id);
      setCurrentTrackIndex(index);
    }
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  // Play next track
  const playNext = () => {
    if (queue.length === 0) return;

    const nextIndex = (currentTrackIndex + 1) % queue.length;
    setCurrentTrackIndex(nextIndex);
    setCurrentTrack(queue[nextIndex]);
  };

  // Play previous track
  const playPrevious = () => {
    if (queue.length === 0) return;

    // If more than 3 seconds into the song, restart it
    if (currentTime > 3) {
      audioRef.current.currentTime = 0;
      return;
    }

    const prevIndex = currentTrackIndex === 0 ? queue.length - 1 : currentTrackIndex - 1;
    setCurrentTrackIndex(prevIndex);
    setCurrentTrack(queue[prevIndex]);
  };

  // Seek to specific time
  const seekTo = (time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  // Toggle shuffle
  const toggleShuffle = () => {
    if (!isShuffled) {
      // Shuffle the queue
      const shuffled = [...queue];
      const currentSong = shuffled[currentTrackIndex];

      // Remove current song and shuffle the rest
      shuffled.splice(currentTrackIndex, 1);

      // Fisher-Yates shuffle
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }

      // Put current song at the beginning
      shuffled.unshift(currentSong);

      setQueue(shuffled);
      setCurrentTrackIndex(0);
    } else {
      // Restore original queue
      const currentSong = queue[currentTrackIndex];
      const originalIndex = originalQueue.findIndex(t => t.id === currentSong.id);
      setQueue(originalQueue);
      setCurrentTrackIndex(originalIndex);
    }
    setIsShuffled(!isShuffled);
  };

  // Toggle repeat mode
  const toggleRepeat = () => {
    const modes = ['off', 'all', 'one'];
    const currentIndex = modes.indexOf(repeatMode);
    const nextMode = modes[(currentIndex + 1) % modes.length];
    setRepeatMode(nextMode);
  };

  // Add track to queue
  const addToQueue = (track) => {
    setQueue([...queue, track]);
    if (!isShuffled) {
      setOriginalQueue([...originalQueue, track]);
    }
  };

  // Set volume
  const changeVolume = (newVolume) => {
    setVolume(newVolume);
    if (newVolume > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  // Toggle mute
  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const value = {
    // State
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    queue,
    currentTrackIndex,
    isShuffled,
    repeatMode,

    // Actions
    togglePlay,
    playTrack,
    playNext,
    playPrevious,
    seekTo,
    toggleShuffle,
    toggleRepeat,
    addToQueue,
    changeVolume,
    toggleMute,
  };

  return (
    <AudioPlayerContext.Provider value={value}>
      {children}
    </AudioPlayerContext.Provider>
  );
};
