import React from 'react';
import CONFIG from '../../data/config';
import projects from '../../data/projects';

import Icon from '../common/Icon';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

// Renders the featured projects and their visual previews.
function Projects() {
  return (
    <section
      id="projects"
      className="section"
    >
      <SectionHeading
        number="02"
        title="projects"
        action={
          <a
            href={CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            all projects
            <Icon
              name="arrow"
              size={13}
            />
          </a>
        }
      />

      <div className="project-list">
        {projects.map((project) => (
          <Reveal key={project.number}>
            <article className="project project-card">
              <div className="project-index">
                {project.number}
              </div>

              <div className="project-main">
                <div className="project-title">
                  <div>
                    <span className="kicker">
                      {project.label}
                    </span>

                    <h2>
                      {project.title}
                    </h2>
                  </div>

                  <Icon
                    name="arrow"
                    size={18}
                  />
                </div>

                <div className="project-content-grid">
                  <div className="project-copy">
                    <p>
                      {project.description}
                    </p>

                    <ul>
                      {project.bullets.map(
                        (bullet) => (
                          <li key={bullet}>
                            {bullet}
                          </li>
                        )
                      )}
                    </ul>

                    <div className="tags">
                      {project.tags.map(
                        (tag) => (
                          <span key={tag}>
                            {tag}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  <div className="project-preview">
                    <div className="preview-chrome">
                      <span />
                      <span />
                      <span />
                      <b>
                        {project.conceptUrl ? 'PROJECT PREVIEW' : 'CONCEPT PREVIEW'}
                      </b>
                    </div>

                    <img
                      src={project.preview}
                      loading="lazy"
                      alt={`${project.title} project preview`}
                    />

                    <div className="preview-overlay">
                      {project.conceptUrl ? (
                        <a
                          href={project.conceptUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} concept`}
                        >
                          VIEW CONCEPT
                          <Icon
                            name="arrow"
                            size={13}
                          />
                        </a>
                      ) : (
                        <>
                          <span>CONCEPT ONLY</span>
                          <Icon
                            name="arrow"
                            size={13}
                          />
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Projects;
