import React from 'react';
import experiences from '../../data/experience';

import SectionHeading from '../common/SectionHeading';

// Renders work history from the shared experience data.
function Experience() {
  return (
    <section
      id="experience"
      className="section"
    >
      <SectionHeading
        number="03"
        title="experience"
      />

      <div className="timeline">
        {experiences.map((experience) => (
          <div
            className="timeline-row"
            key={experience.company}
          >
            <span className="timeline-year">
              {experience.year}
            </span>

            <div>
              <h3>
                {experience.role}
              </h3>

              <span className="company">
                {experience.company}
              </span>

              <p>
                {experience.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
