import React from 'react';

export default function RetroClock({ hour, onChangeHour, isLive, onResetLive }) {
  const formattedHour = String(hour).padStart(2, '0');

  const increment = () => onChangeHour((prev) => (prev + 1) % 24);
  const decrement = () => onChangeHour((prev) => (prev - 1 + 24) % 24);

  const handleWheel = (e) => {
    e.preventDefault();
    if (e.deltaY < 0) increment();
    else decrement();
  };

  return (
    <div className="retro-clock-wrapper" onWheel={handleWheel} title="Scroll or click arrows to test hours">
      <div className="retro-clock-body">
        <div className="retro-clock-screen">
          <span className="retro-digits">{formattedHour}:00</span>
          <span className="retro-mode-tag">{isLive ? 'LIVE' : 'TEST'}</span>
        </div>

        <div className="retro-clock-controls">
          <button
            type="button"
            onClick={increment}
            aria-label="Next Hour"
            className="retro-btn"
          >
            ▲
          </button>
          <button
            type="button"
            onClick={decrement}
            aria-label="Previous Hour"
            className="retro-btn"
          >
            ▼
          </button>
        </div>
      </div>

      {!isLive && (
        <button type="button" onClick={onResetLive} className="retro-sync-btn">
          ↻ Reset to System Time
        </button>
      )}
    </div>
  );
}
