import React from 'react';
import Icon from '../common/Icon';
import SectionHeading from '../common/SectionHeading';

// Displays the academic background section.
function Education() {
  return (
    <section
      id="education"
      className="section"
    >
      <SectionHeading
        number="04"
        title="education"
      />

      <div className="education-card">
        <div className="edu-icon">
          <Icon
            name="grad"
            size={22}
          />
        </div>

        <div>
          <span className="kicker">
            2022 — JUNE 2027
          </span>

          <h2>
            Asian Institute of Science
            and Technology
          </h2>

          <p>
            BS Computer Science
          </p>

          <span className="muted">
            Relevant coursework: Data
            Structures & Algorithms ·
            Database Systems · Operating
            Systems · Computer Networks
          </span>
        </div>
      </div>

    </section>
  );
}

export default Education;
