import React from 'react';
import { featuredProjects, otherProjects } from '../data/portfolioData';

const Projects = ({ onSelectProject }) => {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <div className="section-header-center">
          <span className="section-eyebrow">Portfolio Showcase</span>
          <h3 className="projects-title">Featured Projects</h3>
          <p className="projects-subtitle">
            Klik <strong>View Project</strong> pada setiap proyek untuk membuka halaman detail berisi gambaran tampilan aplikasi, arsitektur sistem, dan penjelasan lengkapnya.
          </p>
        </div>

        <div className="projects-grid">
          {featuredProjects.map((project) => {
            const coverImage = project.images?.[0];
            return (
              <article key={project.slug} className="project-card">
                <div
                  className="project-preview-wrapper"
                  onClick={() => onSelectProject(project.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project.slug);
                    }
                  }}
                >
                  <div className="browser-bar">
                    <span className="browser-dot red" />
                    <span className="browser-dot yellow" />
                    <span className="browser-dot green" />
                    <span className="browser-url">{project.slug}.hamidy.dev</span>
                  </div>

                  {coverImage ? (
                    <div className="project-thumb-frame">
                      <img
                        src={coverImage.src}
                        alt={project.title}
                        className={`project-thumb-img ${coverImage.isTall ? 'tall-preview' : ''}`}
                        loading="lazy"
                      />
                      <div className="project-thumb-overlay">
                        <span className="overlay-pill">
                          {project.images.length > 1
                            ? `Lihat ${project.images.length} Tampilan & Detail →`
                            : 'Lihat Tampilan & Detail →'}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="project-arch-preview">
                      <span className="arch-badge">Backend Architecture</span>
                      <div className="arch-flow">
                        {project.architecture?.layers.slice(0, 3).map((layer, idx) => (
                          <div key={idx} className="arch-node">
                            <span className="arch-node-title">{layer.name}</span>
                            <span className="arch-node-desc">{layer.detail}</span>
                          </div>
                        ))}
                      </div>
                      <div className="project-thumb-overlay">
                        <span className="overlay-pill">Lihat Arsitektur & Detail →</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="project-card-body">
                  <div className="project-card-top">
                    <span className="project-category">{project.category}</span>
                    <span className="project-date">{project.date}</span>
                  </div>

                  <h4 className="project-card-title">{project.title}</h4>
                  <p className="project-card-org">{project.organization}</p>
                  <p className="project-card-summary">{project.summary}</p>

                  <div className="project-tech-list">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span key={tech} className="tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-card-footer">
                    <span className="project-highlight-chip">{project.highlightBadge}</span>
                    <button
                      type="button"
                      className="view-project-btn"
                      onClick={() => onSelectProject(project.slug)}
                    >
                      View Project →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Other Course & Competition Projects */}
        <div className="other-projects-block">
          <h4 className="other-projects-heading">Other Course & Competition Projects</h4>
          <div className="other-projects-grid">
            {otherProjects.map((project) => (
              <div key={project.slug} className="other-project-card">
                <div className="other-project-top">
                  <span className="project-category">{project.category}</span>
                  <span className="other-project-date">{project.date}</span>
                </div>
                <h5 className="other-project-title">{project.title}</h5>
                <p className="other-project-summary">{project.summary}</p>
                <div className="project-tech-list compact">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="other-project-actions">
                  <button
                    type="button"
                    className="view-project-btn small"
                    onClick={() => onSelectProject(project.slug)}
                  >
                    View Project →
                  </button>
                  {project.externalLinks?.[0] && (
                    <a
                      href={project.externalLinks[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="external-mini-link"
                    >
                      {project.externalLinks[0].label} ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
