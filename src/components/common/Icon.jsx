import React from 'react';
const ICONS = {
  arrow: '↗',
  github: '◉',
  linkedin: 'in',
  mail: '✉',
  menu: '☰',
  close: '×',
  download: '↓',
  pin: '⌖',
  grad: '⌁',

  commit: '●',
  pr: '⑂',
  issue: '○',
  fork: '⑄',
  star: '★',

  sun: '☼',
  moon: '☾',
  volume: '◖',
  mute: '◌',

  cloud: '☁',
  send: '↑',
  bot: '✦',
  search: '⌕',
  top: '↑',
  copy: '□',
  check: '✓',
  external: '↗',
  spark: '✦',
  code: '⌘',
  layers: '◈',
  pulse: '◒',
  chevron: '⌄',
  terminal: '›',
};

// Looks up the requested icon and renders it at the configured size.
function Icon({ name, size = 15 }) {
  return (
    <span
      aria-hidden="true"
      className="icon"
      style={{ fontSize: size }}
    >
      {ICONS[name] || '·'}
    </span>
  );
}

export default Icon;
