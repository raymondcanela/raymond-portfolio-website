import React from 'react';
import { useMemo } from 'react';

// Draws the decorative rain effect only while enabled.
function RainEffect({ active }) {
  const drops = useMemo(
    () =>
      Array.from(
        { length: 52 },
        (_, index) => ({
          left: `${(index * 37) % 101}%`,
          delay: `-${((index * 17) % 28) / 10}s`,
          duration: `${0.82 + ((index * 11) % 7) / 20
            }s`,
          height: `${10 + ((index * 13) % 16)
            }px`,
          opacity:
            0.16 +
            ((index * 7) % 7) / 35,
        })
      ),
    []
  );

  return (
    <div
      className={`rain-overlay ${active ? 'visible' : ''
        }`}
      aria-hidden="true"
    >
      <div className="rain-vignette" />

      {drops.map((drop, index) => (
        <span
          key={index}
          className="rain-drop"
          style={{
            left: drop.left,
            animationDelay: drop.delay,
            animationDuration:
              drop.duration,
            height: drop.height,
            opacity: drop.opacity,
          }}
        />
      ))}
    </div>
  );
}

export default RainEffect;
