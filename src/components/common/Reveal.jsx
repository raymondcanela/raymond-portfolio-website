import React from 'react';
import {
  useEffect,
  useRef,
  useState,
} from 'react';

// Uses an intersection observer to reveal content when it enters the viewport.
function Reveal({
  children,
  className = '',
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer =
      new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        },
        {
          threshold: 0.08,
          rootMargin: '0px 0px -30px',
        }
      );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? 'is-visible' : ''
        } ${className}`}
    >
      {children}
    </div>
  );
}

export default Reveal;
