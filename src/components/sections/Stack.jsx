import React from 'react';
import skills from '../../data/skills';

import SectionHeading from '../common/SectionHeading';

// Groups technical skills using the shared skills data.
function Stack() {
  return (
    <section
      id="stack"
      className="section"
    >
      <SectionHeading
        number="05"
        title="stack"
      />

      <div className="skill-grid">
        {Object.entries(skills).map(
          ([category, items]) => (
            <div
              className="skill-group"
              key={category}
            >
              <h3>
                {category}
              </h3>

              <div>
                {items.map((item) => (
                  <span key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}

export default Stack;
