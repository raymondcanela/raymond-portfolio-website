import React from 'react';
import gallery from '../../data/gallery';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

// Renders the reusable gallery preview section.
function Gallery() {
  return (
    <section id="gallery" className="section gallery-section">
      <SectionHeading number="04" title="gallery" action={<span className="section-note">art & visual experiments</span>} />
      <div className="gallery-intro">
        <p>A growing collection of illustrations, studies, edits, and things I make outside of code.</p>
        <span className="gallery-count">{gallery.length} SLOTS</span>
      </div>
      <div className="gallery-grid">
        {gallery.map((item) => (
          <Reveal key={item.number}>
            <figure className="gallery-card">
              {item.type === 'video' ? <video
                src={item.media}
                poster={item.image}
                muted
                playsInline
                loop
                preload="metadata"
                controls
              /> : <img src={item.image} alt={item.alt || item.title} />}
              {item.isNew && <span className="gallery-new-badge">NEW</span>}
              <figcaption>
                <span>
                  {item.category}
                </span>
                <strong>
                  {item.title}
                </strong>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
