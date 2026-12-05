import React from 'react';
import tools from '../../data/tools';
import Icon from '../common/Icon';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

// Renders the reusable tools showcase.
function Tools() {
  return (
    <section id="tools" className="section tools-section">
      <SectionHeading
        number="02"
        title="tools"
        action={
          <span className="section-note">
            things I build for myself
          </span>
        }
      />

      <div className="tool-grid">
        {tools.map((tool) => (
          <Reveal key={tool.number}>
            <article className="tool-card">
              <div className="tool-topline">
                <span>
                  {tool.number}
                </span>
                <span>
                  {tool.status}
                </span>
              </div>

              <div className="tool-art">
                <span className="sticker sticker-one">BUILD</span>
                <span className="sticker sticker-two">01</span>
                <div className="tool-mark">
                  <span>TOOL</span>
                  <strong>
                    {tool.number}
                  </strong>
                </div>
              </div>

              <div className="tool-copy">
                <span className="kicker">
                  {tool.label}
                </span>
                <h2>
                  {tool.title}
                </h2>
                <p>
                  {tool.description}
                </p>

                <div className="tags">
                  {tool.tags.map((tag) => (
                    <span key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                {tool.href ? (
                  <a
                    className="tool-link"
                    href={tool.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    open tool
                    <Icon name="arrow" size={13} />
                  </a>
                ) : (
                  <span className="tool-link muted-link">
                    link coming soon
                    <Icon name="arrow" size={13} />
                  </span>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Tools;
