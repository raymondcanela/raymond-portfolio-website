import React from 'react';
// Renders the shared numbered section heading.
function SectionHeading({ number, title, action }) {
  return (
    <div className="section-heading">
      <span>
        {number} — {title}
      </span>

      {action}
    </div>
  );
}

export default SectionHeading;
