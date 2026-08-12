// Format time in seconds to MM:SS format
export const formatTime = (seconds) => {
  if (isNaN(seconds) || seconds === Infinity) {
    return '0:00';
  }

  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

// Calculate percentage for progress bar
export const getProgressPercentage = (currentTime, duration) => {
  if (!duration || duration === 0) return 0;
  return (currentTime / duration) * 100;
};

// Get time from progress bar click position
export const getTimeFromProgress = (clickX, progressBarWidth, duration) => {
  const percentage = clickX / progressBarWidth;
  return percentage * duration;
};

// Fisher-Yates shuffle algorithm
export const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Get next track based on current index and queue length
export const getNextTrackIndex = (currentIndex, queueLength) => {
  return (currentIndex + 1) % queueLength;
};

// Get previous track based on current index and queue length
export const getPreviousTrackIndex = (currentIndex, queueLength) => {
  return currentIndex === 0 ? queueLength - 1 : currentIndex - 1;
};
