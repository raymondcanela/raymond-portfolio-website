import React from 'react';
import CONFIG from '../../data/config';
import Icon from '../common/Icon';

// Handles both in-page anchors and links to standalone pages.
function NavLink({ item, active, onNavigate }) {
  const [id, label, type] = item;
  return (
    <a
      className={active === id ? 'active' : ''}
      href={type === 'page' ? `/${id}` : `#${id}`}
      onClick={(event) => {
        if (type === 'page') return;
        event.preventDefault();
        onNavigate(id, type);
      }}
    >
      <span>
        {label}
      </span>
      {type === 'page' && <span className="nav-arrow">↗</span>}
    </a>
  );
}

// Groups portfolio sections, Explore pages, and preference controls.
function Sidebar({ active, menuOpen, dark, sound, rainEnabled, nav, onNavigate, onToggleTheme, onToggleSound, onToggleRain, onOpenPalette, play }) {
  const sections = nav.filter(([, , type]) => type === 'section');
  const pages = nav.filter(([, , type]) => type === 'page');

  return (
    <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
      <a className="brand" href="/" onClick={() => onNavigate('home', 'section')}>Raymond Canela</a>
      <div className="side-role">DATA · BACKEND · CLOUD</div>

      <div className="side-nav-group">
        <span className="side-nav-label">Portfolio</span>
        <nav>
          {sections.map((item) => <NavLink
            key={item[0]}
            item={item}
            active={active}
            onNavigate={onNavigate}
          />)}
        </nav>
      </div>

      <div className="side-nav-group side-nav-secondary">
        <span className="side-nav-label">Explore</span>
        <nav>
          {pages.map((item) => <NavLink
            key={item[0]}
            item={item}
            active={active}
            onNavigate={onNavigate}
          />)}
        </nav>
      </div>

      <div className="side-bottom">
        <div className="side-controls">
          <button onClick={() => {
            onToggleTheme();
            play();
          }}>
            <Icon name={dark ? 'sun' : 'moon'} />
            {dark ? 'Light mode' : 'Dark mode'}
          </button>
          <button onClick={() => {
            onToggleSound();
            play();
          }}>
            <Icon name={sound ? 'volume' : 'mute'} />
            {sound ? 'Sound on' : 'Sound off'}
          </button>
          <button onClick={() => {
            onToggleRain();
            play();
          }}><Icon name="cloud" />Rain {rainEnabled ? 'on' : 'off'}</button>
          <button onClick={() => {
            onOpenPalette();
            play();
          }}><Icon name="search" />Command menu <kbd>⌘K</kbd></button>
        </div>
        <a
          href="/assets/Raymond-Canela-Resume.pdf"
          download
          className="resume-link"
          onClick={play}
        ><Icon name="download" />Resume</a>
        <div className="social-links">
          <a
            href={CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Icon name="github" />
          </a>
          <a
            href={CONFIG.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Icon name="linkedin" />
          </a>
          <a href={`mailto:${CONFIG.email}`} aria-label="Email">
            <Icon name="mail" />
          </a>
        </div>
        <div className="availability">
          <span />
          {CONFIG.availability}
        </div>
      </div>
    </aside>
  );
}
export default Sidebar;
