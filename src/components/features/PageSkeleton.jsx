import React from 'react';
import {
  useEffect,
  useState,
} from 'react';

// Provides the reusable placeholder layout for loading content.
function PageSkeleton() {
  const [loadProgress, setLoadProgress] =
    useState(7);

  useEffect(() => {
    const id = setInterval(() => {
      setLoadProgress((value) =>
        Math.min(
          100,
          value +
          Math.ceil(
            Math.random() * 12
          )
        )
      );
    }, 85);

    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="page-loader"
      role="status"
      aria-label="Loading portfolio"
    >
      <div
        className="loader-grid"
        aria-hidden="true"
      />

      <div
        className="loader-scan"
        aria-hidden="true"
      />

      <div className="loader-corner loader-corner-tl" />
      <div className="loader-corner loader-corner-tr" />
      <div className="loader-corner loader-corner-bl" />
      <div className="loader-corner loader-corner-br" />

      <div className="loader-inner">
        <div className="loader-top">
          <span className="loader-brand">
            RC / PORTFOLIO
          </span>

          <span>
            INITIALIZING SYSTEM
          </span>
        </div>

        <div className="loader-hero">
          <div className="loader-portrait">
            <span />
          </div>

          <div className="loader-copy">
            <span className="skeleton-line tiny" />
            <span className="skeleton-line title" />
            <span className="skeleton-line title short" />
            <span className="skeleton-line body" />
            <span className="skeleton-line body medium" />
            <span className="skeleton-line body short" />

            <div className="loader-links">
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>

        <div className="loader-sections">
          <div className="loader-section-head">
            <span className="skeleton-line tiny" />
            <span className="skeleton-line section-title" />
          </div>

          <div className="loader-cards">
            <div />
            <div />
          </div>
        </div>

        <div className="loader-status">
          <span>
            <i /> ALL SYSTEMS NOMINAL
          </span>

          <strong>
            LOADING{' '}
            <b>{loadProgress}%</b>
          </strong>
        </div>
      </div>
    </div>
  );
}

export default PageSkeleton;
