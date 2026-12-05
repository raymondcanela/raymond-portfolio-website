import React from 'react';
import CONFIG from '../../data/config';

import Icon from '../common/Icon';
import SignalPanel from '../features/SignalPanel';
import Weather from '../features/Weather';

// Introduces the portfolio owner and displays the weather and contact controls.
function Hero({
  rainEnabled,
  onRainChange,
  onRainToggle,
  copied,
  onCopyEmail,
  play,
}) {
  return (
    <section
      id="home"
      className="hero section"
    >
      <div className="hero-visual">
        <div
          className="portrait-mark"
          aria-label="Portrait of Raymond Canela. Hover to see the halftone treatment."
        >
          <img
            className="portrait-original"
            src="/assets/raymond-canela-profile-original.jpg"
            alt="Raymond Canela portrait"
          />

          <img
            className="portrait-halftone"
            src="/assets/raymond-canela-halftone.png"
            alt="Raymond Canela halftone portrait"
          />

          <span>01</span>
          <small>
            RAYMOND / CANELA
          </small>
        </div>

        <div className="visual-note">
          CS · 4TH YEAR
          <br />
          CAVITE, PH
        </div>

        <Weather
          onRainChange={onRainChange}
          rainEnabled={rainEnabled}
          onRainToggle={onRainToggle}
        />
      </div>

      <div className="hero-copy">
        <SignalPanel />

        <div className="eyebrow">
          HELLO, I'M
        </div>

        <h1>
          Raymond
          <br />
          <em>Canela.</em>
        </h1>

        <p className="hero-role">
          {CONFIG.role}
        </p>

        <p className="intro">
          I build backend systems,
          data pipelines, and
          cloud-based applications.
          I'm interested in entry-level engineering opportunities where I can contribute to real-world projects and continue growing as a Data Engineer or Backend Engineer.
        </p>

        <div className="hero-links">
          <a
            href={`mailto:${CONFIG.email}`}
            onClick={play}
          >
            email
            <Icon
              name="arrow"
              size={13}
            />
          </a>

          <a
            href={CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={play}
          >
            github
            <Icon
              name="arrow"
              size={13}
            />
          </a>

          <a
            href={CONFIG.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            onClick={play}
          >
            linkedin
            <Icon
              name="arrow"
              size={13}
            />
          </a>

          <a
            className="resume-inline"
            href="/assets/Raymond-Canela-Resume.pdf"
            target="_blank"
            rel="noreferrer"
            onClick={play}
            aria-label="View Raymond Canela resume"
          >
            resume
            <Icon
              name="external"
              size={13}
            />
          </a>

          <button
            className="copy-link"
            onClick={onCopyEmail}
          >
            {copied ? (
              <Icon name="check" />
            ) : (
              <Icon name="copy" />
            )}

            {copied
              ? 'copied'
              : 'copy email'}
          </button>
        </div>
      </div>

      <div className="hero-footer">
        <span>
          <Icon name="pin" />
          {CONFIG.location}
        </span>

        <span>
          {CONFIG.availability}
        </span>
      </div>
    </section>
  );
}

export default Hero;
