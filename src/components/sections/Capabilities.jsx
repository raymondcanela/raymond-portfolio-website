import React from 'react';
import {
  useEffect,
  useRef,
  useState,
} from 'react';

import Icon from '../common/Icon';
import Reveal from '../common/Reveal';
import TetrisMini from '../features/TetrisMini';

import capabilities from '../../data/capabilities';

// Displays capability cards and their expanded content.
function CapabilitiesSection() {
  const listRef = useRef(null);
  const [listHeight, setListHeight] =
    useState(0);

  useEffect(() => {
    const element = listRef.current;

    if (!element) return;

    // Measures the expanded content to keep the accordion layout in sync.
    const updateHeight = () => {
      setListHeight(
        Math.ceil(
          element.getBoundingClientRect()
            .height
        )
      );
    };

    updateHeight();

    const resizeObserver =
      new ResizeObserver(updateHeight);

    resizeObserver.observe(element);

    return () =>
      resizeObserver.disconnect();
  }, []);

  return (
    <section
      id="capabilities"
      className="capabilities-section section"
    >
      <div className="capabilities-intro">
        <span className="capabilities-eyebrow">
          CAPABILITIES / 01
        </span>

        <h2>
          what I can
          <br />
          <em>do...</em>
        </h2>

        <p>
          I build practical software
          around data, backend systems,
          and cloud infrastructure —
          with a focus on learning
          quickly and turning ideas into
          working systems.
        </p>

        <span className="capabilities-note">
          INTERESTED IN DATA / BACKEND ROLES
        </span>

        <TetrisMini
          height={
            listHeight
              ? Math.max(
                650,
                listHeight - 300
              )
              : 650
          }
        />
      </div>

      <div
        className="capabilities-list"
        ref={listRef}
      >
        {capabilities.map((item) => (
          <Reveal key={item.number}>
            <article className="capability-row">
              <div className="capability-number">
                {item.number}
              </div>

              <div className="capability-main">
                <div className="capability-title">
                  <h3>
                    {item.title}
                  </h3>

                  <Icon
                    name="arrow"
                    size={17}
                  />
                </div>

                <p>
                  {item.description}
                </p>

                <div className="capability-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default CapabilitiesSection;
