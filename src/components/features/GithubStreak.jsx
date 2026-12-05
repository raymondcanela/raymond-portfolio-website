import React from 'react';
import Reveal from '../common/Reveal';
import Icon from '../common/Icon';
import { useMemo, useState } from 'react';

import CONFIG from '../../data/config';

// Displays the contribution streak visual and related link.
function GithubStreak() {
  const [imageSrc, setImageSrc] = useState(() =>
    `https://streak-stats.demolab.com/?user=${CONFIG.github}&theme=transparent&hide_border=true&background=00000000&ring=888888&fire=555555&currStreakLabel=888888&sideLabels=888888&dates=888888&currStreakNum=171717`
  );

  const fallbackSrc = useMemo(
    () => `https://github-readme-streak-stats-eight.vercel.app/?user=${CONFIG.github}&theme=transparent&hide_border=true&background=00000000&ring=888888&fire=555555&currStreakLabel=888888&sideLabels=888888&dates=888888&currStreakNum=171717`,
    []
  );

  return (
    <Reveal className="streak-card">
      <div className="streak-head">
        <div>
          <span className="kicker">
            CONSISTENCY
          </span>

          <h3>
            GitHub contribution streak
          </h3>
        </div>

        <span className="streak-live">
          <i /> LIVE
        </span>
      </div>

      <div className="streak-visual">
        <img
          src={imageSrc}
          alt="GitHub contribution streak"
          onError={() => {
            if (imageSrc !== fallbackSrc) {
              setImageSrc(fallbackSrc);
            }
          }}
        />
      </div>

      <div className="streak-note">
        <span>
          Activity updates automatically
          from GitHub
        </span>

        <a
          href={CONFIG.githubUrl}
          target="_blank"
          rel="noreferrer"
        >
          view profile
          <Icon
            name="arrow"
            size={12}
          />
        </a>
      </div>
    </Reveal>
  );
}

export default GithubStreak;
