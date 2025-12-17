import React from "react";

function ProgressBar({ progress }) {
  return (
    <div className="progress-container">
  <div className="progress-bg">
    <div className="progress-fill" style={{ width: `${progress}%` }} />
  </div>
  <div className="progress-text">{Math.round(progress)}% completed</div>
</div>

  );
}

export default ProgressBar;
