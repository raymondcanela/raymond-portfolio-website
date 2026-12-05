import React from 'react';
import Icon from '../common/Icon';

// Provides the compact menu and theme controls on small screens.
function MobileHeader({
  dark,
  menuOpen,
  onToggleTheme,
  onToggleMenu,
  play,
}) {
  return (
    <header className="mobile-header">
      <a
        className="brand"
        href="#home"
        onClick={play}
      >
        Raymond Canela
      </a>

      <div className="mobile-actions">
        <button
          onClick={() => {
            onToggleTheme();
            play();
          }}
        >
          <Icon
            name={
              dark ? 'sun' : 'moon'
            }
          />
        </button>

        <button
          onClick={() => {
            onToggleMenu();
            play();
          }}
        >
          {menuOpen ? (
            <Icon name="close" />
          ) : (
            <Icon name="menu" />
          )}
        </button>
      </div>
    </header>
  );
}

export default MobileHeader;
