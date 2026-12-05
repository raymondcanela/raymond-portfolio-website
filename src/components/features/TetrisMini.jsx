import React from 'react';
// Renders the decorative Tetris-style animation.
function TetrisMini({ height }) {
  const pieces = [
    {
      type: 'tetris-i',
      style: {
        '--x': '18%',
        '--delay': '0s',
        '--duration': '5.6s',
      },
    },
    {
      type: 'tetris-t',
      style: {
        '--x': '47%',
        '--delay': '1.1s',
        '--duration': '6.4s',
      },
    },
    {
      type: 'tetris-l',
      style: {
        '--x': '72%',
        '--delay': '2.2s',
        '--duration': '5.9s',
      },
    },
    {
      type: 'tetris-o',
      style: {
        '--x': '35%',
        '--delay': '3.5s',
        '--duration': '7.2s',
      },
    },
    {
      type: 'tetris-z',
      style: {
        '--x': '82%',
        '--delay': '4.4s',
        '--duration': '6.1s',
      },
    },
    {
      type: 'tetris-i',
      style: {
        '--x': '7%',
        '--delay': '5.2s',
        '--duration': '7.0s',
      },
    },
    {
      type: 'tetris-t',
      style: {
        '--x': '61%',
        '--delay': '2.8s',
        '--duration': '7.6s',
      },
    },
    {
      type: 'tetris-l',
      style: {
        '--x': '28%',
        '--delay': '6.0s',
        '--duration': '6.8s',
      },
    },
    {
      type: 'tetris-o',
      style: {
        '--x': '88%',
        '--delay': '7.0s',
        '--duration': '8.0s',
      },
    },
  ];

  return (
    <div
      className="tetris-mini"
      style={
        height
          ? {
            '--tetris-height': `${height}px`,
          }
          : undefined
      }
      aria-hidden="true"
    >
      <div className="tetris-label">
        <span>PROCESS / PLAY</span>
        <span>SYS.01</span>
      </div>

      <div className="tetris-board">
        <div className="tetris-grid" />

        <div className="tetris-floor">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>

        {pieces.map((piece, index) => (
          <div
            className={`tetris-piece ${piece.type}`}
            style={piece.style}
            key={index}
          >
            {Array.from(
              { length: 4 },
              (_, cellIndex) => (
                <i key={cellIndex} />
              )
            )}
          </div>
        ))}
      </div>

      <div className="tetris-footer">
        <span>BUILD · TEST · ITERATE</span>
        <b>+ DATA</b>
      </div>
    </div>
  );
}

export default TetrisMini;
