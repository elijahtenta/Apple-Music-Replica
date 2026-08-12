import React, { useRef } from 'react';
import { formatTime, getProgressPercentage, getTimeFromProgress } from '../../utils/audioUtils';
import './ProgressBar.css';

const ProgressBar = ({ currentTime, duration, onSeek }) => {
  const progressBarRef = useRef(null);

  const handleProgressClick = (e) => {
    const progressBar = progressBarRef.current;
    const rect = progressBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = getTimeFromProgress(clickX, rect.width, duration);
    onSeek(newTime);
  };

  const progressPercentage = getProgressPercentage(currentTime, duration);

  return (
    <div className="progress-bar-container">
      <span className="time-display">{formatTime(currentTime)}</span>
      <div
        className="progress-bar"
        ref={progressBarRef}
        onClick={handleProgressClick}
      >
        <div
          className="progress-bar-fill"
          style={{ width: `${progressPercentage}%` }}
        >
          <div className="progress-bar-thumb"></div>
        </div>
      </div>
      <span className="time-display">{formatTime(duration)}</span>
    </div>
  );
};

export default ProgressBar;
