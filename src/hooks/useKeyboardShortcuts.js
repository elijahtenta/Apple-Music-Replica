import { useEffect } from 'react';
import { useAudioPlayer } from './useAudioPlayer';

export const useKeyboardShortcuts = () => {
  const { togglePlay, playNext, playPrevious, seekTo, currentTime, duration, changeVolume, volume } = useAudioPlayer();

  useEffect(() => {
    const handleKeyPress = (e) => {
      // Don't trigger shortcuts if user is typing in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
      }

      switch (e.key) {
        case ' ':
          e.preventDefault();
          togglePlay();
          break;

        case 'ArrowRight':
          e.preventDefault();
          if (e.shiftKey) {
            // Skip to next track
            playNext();
          } else {
            // Seek forward 5 seconds
            seekTo(Math.min(currentTime + 5, duration));
          }
          break;

        case 'ArrowLeft':
          e.preventDefault();
          if (e.shiftKey) {
            // Skip to previous track
            playPrevious();
          } else {
            // Seek backward 5 seconds
            seekTo(Math.max(currentTime - 5, 0));
          }
          break;

        case 'ArrowUp':
          e.preventDefault();
          // Increase volume
          changeVolume(Math.min(volume + 0.1, 1));
          break;

        case 'ArrowDown':
          e.preventDefault();
          // Decrease volume
          changeVolume(Math.max(volume - 0.1, 0));
          break;

        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [togglePlay, playNext, playPrevious, seekTo, currentTime, duration, changeVolume, volume]);
};
