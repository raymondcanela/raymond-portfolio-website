import React from 'react';
import Icon from '../common/Icon';

// Groups the fixed assistant and back-to-top controls.
function FloatingControls({
  chatOpen,
  onToggleChat,
  onBackToTop,
  play,
}) {
  return (
    <>
      <div className="shortcut-hint">
        ⌘ K
      </div>

      <button
        className="chat-fab"
        onClick={() => {
          onToggleChat();
          play();
        }}
        aria-label="Open portfolio assistant"
      >
        <Icon
          name={
            chatOpen ? 'close' : 'bot'
          }
          size={21}
        />

        <span>
          {chatOpen ? 'Close' : 'Ask me'}
        </span>
      </button>

      <button
        className="back-top"
        onClick={() => {
          onBackToTop();
          play();
        }}
        aria-label="Back to top"
      >
        <Icon name="top" />
      </button>
    </>
  );
}

export default FloatingControls;
