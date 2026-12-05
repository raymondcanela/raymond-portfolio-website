import React from 'react';
import { useEffect, useState } from 'react';
import Icon from '../common/Icon';

const ACTIONS = [
  ['Go to about', 'home', '⌂', 'section'],
  ['Go to capabilities', 'capabilities', '✦', 'section'],
  ['Go to projects', 'projects', '⌘', 'section'],
  ['Go to experience', 'experience', '↗', 'section'],
  ['Go to education', 'education', '□', 'section'],
  ['Go to stack', 'stack', '◈', 'section'],
  ['Go to GitHub', 'github', '◉', 'section'],
  ['Open tools', 'tools', '⚒', 'page'],
  ['Open blog', 'blog', '✎', 'page'],
  ['Open gallery', 'gallery', '▧', 'page'],
  ['Open contact', 'contact', '✉', 'section'],
  ['Toggle theme', 'theme', '☼', 'action'],
  ['Open assistant', 'chat', '✦', 'action'],
];

// Shows searchable shortcuts for navigation and interface actions.
function CommandPalette({ onClose, onChat, onTheme, onNavigate }) {
  const [query, setQuery] = useState('');
  const filteredActions = ACTIONS.filter(([label]) => label.toLowerCase().includes(query.toLowerCase()));
  // Dispatches the selected shortcut after closing the palette.
  const run = (id, type) => {
    onClose();
    if (id === 'theme') return onTheme();
    if (id === 'chat') return onChat();
    onNavigate(id, type);
  };
  useEffect(() => {
    const handleKeyDown = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);
  return (
    <div className="palette-backdrop" onMouseDown={onClose}>
      <div className="palette" onMouseDown={(event) => event.stopPropagation()}>
        <div className="palette-search">
          <Icon name="search" size={18} />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump to anything…"
          />
          <kbd>ESC</kbd>
        </div>
        <div className="palette-list">
          {filteredActions.map(([label, id, icon, type]) => <button key={id} onClick={() => run(id, type)}>
            <span>
              {icon}
            </span>
            {label}
            <kbd>↵</kbd>
          </button>)}
          {!filteredActions.length && <div className="palette-empty">No matching command.</div>}
        </div>
        <div className="palette-footer">
          <span>PORTFOLIO COMMAND CENTER</span>
          <span>↑↓ navigate · enter select</span>
        </div>
      </div>
    </div>
  );
}
export default CommandPalette;
