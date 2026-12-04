import React, { useState, useEffect } from 'react';
import { allProjects } from '../data/portfolioData';

const ProjectDetail = ({ slug, onBack, onSelectProject }) => {
  const projectIndex = allProjects.findIndex((p) => p.slug === slug);
  const project = allProjects[projectIndex];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [fullScrollView, setFullScrollView] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setFullScrollView(false);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!project) {
    return (
      <main className="project-detail-page">
        <div className="project-detail-container">
          <button type="button" className="back-btn" onClick={onBack}>
            ← Kembali ke Portofolio
          </button>
          <div className="detail-empty">
            <h2>Project tidak ditemukan</h2>
            <p>Halaman proyek yang kamu cari tidak tersedia.</p>
          </div>
        </div>
      </main>
    );
  }

  const prevProject = projectIndex > 0 ? allProjects[projectIndex - 1] : null;
  const nextProject =
    projectIndex < allProjects.length - 1 ? allProjects[projectIndex + 1] : null;
  const activeImage = project.images?.[activeImageIdx];

  return (
    <main className="project-detail-page">
      <div className="project-detail-container">
        {/* Top Navigation Bar */}
        <div className="detail-topbar">
          <button type="button" className="back-btn" onClick={onBack}>
            ← Kembali ke Portofolio
          </button>
          <span className="detail-status-badge">{project.status}</span>
        </div>

        {/* Project Hero Header */}
        <header className="detail-hero">
          <div className="detail-meta-row">
            <span className="project-category">{project.category}</span>
            <span className="detail-dot">•</span>
            <span className="detail-date">{project.date}</span>
          </div>
          <h1 className="detail-title">{project.title}</h1>
          <p className="detail-subtitle">{project.subtitle}</p>

          <div className="detail-role-bar">
            <div className="role-item">
              <span className="role-label">Role</span>
              <span className="role-value">{project.role}</span>
            </div>
            <div className="role-item">
              <span className="role-label">Organization / Client</span>
              <span className="role-value">{project.organization}</span>
            </div>
            <div className="role-item">
              <span className="role-label">Timeline</span>
              <span className="role-value">{project.date}</span>
            </div>
          </div>

          <div className="detail-tech-row">
            {project.techStack.map((tech) => (
              <span key={tech} className="tech-pill large">
                {tech}
              </span>
            ))}
          </div>
        </header>

        {/* Visual Showcase Section */}
        {project.images && project.images.length > 0 && (
          <section className="detail-visual-section">
            <div className="visual-section-header">
              <div>
                <h2 className="detail-section-heading">Gambaran Tampilan Portofolio</h2>
                <p className="visual-caption-sub">{activeImage?.title}</p>
              </div>
              <div className="visual-controls">
                {activeImage?.isTall && (
                  <button
                    type="button"
                    className="visual-control-btn"
                    onClick={() => setFullScrollView((v) => !v)}
                  >
                    {fullScrollView ? 'Mode Scroll Frame' : 'Tampilkan Penuh'}
                  </button>
                )}
                <button
                  type="button"
                  className="visual-control-btn accent"
                  onClick={() => setLightboxOpen(true)}
                >
                  Perbesar Gambar ⤢
                </button>
              </div>
            </div>

            {project.images.length > 1 && (
              <div className="gallery-tabs">
                {project.images.map((img, idx) => (
                  <button
                    key={img.title}
                    type="button"
                    className={`gallery-tab ${idx === activeImageIdx ? 'active' : ''}`}
                    onClick={() => setActiveImageIdx(idx)}
                  >
                    Tampilan {idx + 1}: {img.title}
                  </button>
                ))}
              </div>
            )}

            <div className="detail-browser-mockup">
              <div className="browser-bar">
                <span className="browser-dot red" />
                <span className="browser-dot yellow" />
                <span className="browser-dot green" />
                <span className="browser-url">
                  https://{project.slug}.hamidy.dev — {activeImage?.title}
                </span>
              </div>
              <div
                className={`detail-image-stage ${
                  activeImage?.isTall && !fullScrollView ? 'scrollable-stage' : 'full-stage'
                }`}
              >
                <img
                  src={activeImage.src}
                  alt={activeImage.title}
                  className="detail-showcase-img"
                  onClick={() => setLightboxOpen(true)}
                />
              </div>
            </div>

            {activeImage?.isTall && !fullScrollView && (
              <p className="scroll-hint">
                Scroll di dalam area preview di atas untuk melihat keseluruhan halaman, atau klik{' '}
                <strong>Perbesar Gambar</strong>.
              </p>
            )}

            {activeImage?.caption && (
              <p className="detail-image-caption">{activeImage.caption}</p>
            )}
          </section>
        )}

        {project.architecture && (
          <section className="detail-visual-section">
            <h2 className="detail-section-heading">{project.architecture.title}</h2>
            <div className="detail-arch-card">
              {project.architecture.layers.map((layer, idx) => (
                <div key={idx} className="detail-arch-step">
                  <div className="arch-step-num">0{idx + 1}</div>
                  <div className="arch-step-content">
                    <h3>{layer.name}</h3>
                    <p>{layer.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Key Metrics Strip */}
        {project.metrics && project.metrics.length > 0 && (
          <section className="detail-metrics-grid">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="detail-metric-card">
                <span className="metric-value">{metric.value}</span>
                <span className="metric-label">{metric.label}</span>
              </div>
            ))}
          </section>
        )}

        {/* Description & Key Highlights */}
        <section className="detail-content-grid">
          <div className="detail-card">
            <h2 className="detail-section-heading">Tentang Proyek</h2>
            <p className="detail-overview-text">{project.overview}</p>

            {project.externalLinks && project.externalLinks.length > 0 && (
              <div className="detail-external-links">
                {project.externalLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="detail-ext-btn"
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="detail-card">
            <h2 className="detail-section-heading">Fitur Utama & Kontribusi</h2>
            <ul className="detail-highlights-list">
              {project.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Bottom Prev / Next Project Navigation */}
        <nav className="detail-footer-nav" aria-label="Project navigation">
          {prevProject ? (
            <button
              type="button"
              className="detail-nav-card prev"
              onClick={() => onSelectProject(prevProject.slug)}
            >
              <span className="nav-dir">← Proyek Sebelumnya</span>
              <span className="nav-proj-name">{prevProject.title}</span>
            </button>
          ) : (
            <div />
          )}

          {nextProject ? (
            <button
              type="button"
              className="detail-nav-card next"
              onClick={() => onSelectProject(nextProject.slug)}
            >
              <span className="nav-dir">Proyek Selanjutnya →</span>
              <span className="nav-proj-name">{nextProject.title}</span>
            </button>
          ) : (
            <div />
          )}
        </nav>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && activeImage && (
        <div
          className="lightbox-backdrop"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-header">
              <span>{activeImage.title}</span>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setLightboxOpen(false)}
              >
                ✕ Tutup
              </button>
            </div>
            <div className="lightbox-scroll-area">
              <img src={activeImage.src} alt={activeImage.title} />
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default ProjectDetail;
