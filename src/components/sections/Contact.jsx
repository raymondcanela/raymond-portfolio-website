import React from 'react';
import CONFIG from '../../data/config';

import Icon from '../common/Icon';
import SectionHeading from '../common/SectionHeading';

// Displays contact links and the shared copy-email action.
function Contact({
  copied,
  onCopyEmail,
  play,
}) {
  return (
    <section
      id="contact"
      className="section contact"
    >
      <SectionHeading
        number="07"
        title="contact"
      />

      <div className="contact-inner">
        <h2>
          Let's build something
          <br />
          <em>useful.</em>
        </h2>

        <p>
          I'm interested in entry-level opportunities in
          Data Engineering, Backend
          Development, or Cloud
          Computing.
        </p>

        <div className="contact-actions">
          <a
            className="contact-button"
            href={`mailto:${CONFIG.email}`}
            onClick={play}
          >
            get in touch
            <Icon
              name="arrow"
              size={15}
            />
          </a>

          <button
            className="contact-copy"
            onClick={onCopyEmail}
          >
            {copied ? (
              <Icon name="check" />
            ) : (
              <Icon name="copy" />
            )}

            {copied
              ? 'copied'
              : 'copy email'}
          </button>
        </div>

        <div className="contact-details">
          <span>
            {CONFIG.email}
          </span>
          <span>
            {CONFIG.phone}
          </span>
          <span>
            {CONFIG.location}
          </span>
        </div>
      </div>
    </section>
  );
}

export default Contact;
