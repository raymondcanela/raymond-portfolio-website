import React from 'react';
import { useRef } from 'react';

// Applies a small pointer-following movement to interactive elements.
function Magnetic({
  children,
  className = '',
}) {
  const ref = useRef(null);

  // Calculates the pointer offset relative to the element center.
  const move = (event) => {
    const element = ref.current;

    if (!element) return;

    const rect =
      element.getBoundingClientRect();

    element.style.setProperty(
      '--mx',
      `${(
        event.clientX -
        rect.left -
        rect.width / 2
      ) * 0.12}px`
    );

    element.style.setProperty(
      '--my',
      `${(
        event.clientY -
        rect.top -
        rect.height / 2
      ) * 0.12}px`
    );
  };

  // Resets the magnetic offset when the pointer leaves.
  const leave = () => {
    const element = ref.current;

    if (!element) return;

    element.style.setProperty(
      '--mx',
      '0px'
    );

    element.style.setProperty(
      '--my',
      '0px'
    );
  };

  return (
    <div
      ref={ref}
      className={`magnetic ${className}`}
      onMouseMove={move}
      onMouseLeave={leave}
    >
      {children}
    </div>
  );
}

export default Magnetic;
