import React from 'react';
import {
  useEffect,
  useState,
} from 'react';

// Renders the small system-status and time display.
function SignalPanel() {
  const [time, setTime] =
    useState(new Date());

  useEffect(() => {
    const id = setInterval(
      () => setTime(new Date()),
      1000
    );

    return () => clearInterval(id);
  }, []);

  return (
    <div className="signal-panel">
      <div className="signal-top">
        <span>
          RAYMOND_OS / SYSTEM STATUS
        </span>

        <span>
          {time.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          })}
        </span>
      </div>

      <div className="signal-grid">
        <div>
          <span>FOCUS</span>
          <strong>
            DATA + BACKEND
          </strong>
        </div>

        <div>
          <span>STATUS</span>

          <strong className="status-live">
            <i /> AVAILABLE
          </strong>
        </div>

        <div>
          <span>BASE</span>
          <strong>CAVITE, PH</strong>
        </div>

        <div>
          <span>BUILD</span>
          <strong>REACT / VITE</strong>
        </div>
      </div>

      <div className="signal-bar">
        <span style={{ width: '82%' }} />
      </div>

      <div className="signal-bottom">
        <span>COFFEE METER</span>
        <b>82%</b>
      </div>
    </div>
  );
}

export default SignalPanel;
