import React from 'react';
import {
  workExperiences,
  achievements,
  organizationalExperiences
} from '../data/portfolioData';

const Experience = ({ onSelectProject }) => {
  return (
    <section className="experience" id="experience">
      <div className="experience-container">
        <div className="section-header-center">
          <span className="section-eyebrow">Career &amp; Leadership</span>
          <h3 className="experience-title">Professional Experience</h3>
        </div>

        <div className="experience-list">
          {workExperiences.map((exp, index) => (
            <div key={index} className="experience-item">
              <div className="experience-details">
                <div className="experience-meta">
                  <div className="experience-info">
                    <span className="exp-type-badge">{exp.type}</span>
                    <h4>{exp.title}</h4>
                    <p className="experience-company">{exp.company}</p>
                  </div>
                  <span className="experience-date">{exp.date}</span>
                </div>

                <ul className="experience-bullets">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>

                {exp.projectSlug && (
                  <button
                    type="button"
                    className="experience-link"
                    onClick={() => onSelectProject(exp.projectSlug)}
                  >
                    View Project &amp; Preview →
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Achievements & Organizational Experience */}
        <div className="org-achievement-grid">
          <div className="sub-section-card">
            <h4 className="sub-section-title">Achievements</h4>
            {achievements.map((ach, idx) => (
              <div key={idx} className="mini-record">
                <div className="mini-record-header">
                  <strong>{ach.title}</strong>
                  <span className="mini-date">{ach.year}</span>
                </div>
                <p className="mini-org">{ach.event}</p>
                <p className="mini-desc">{ach.description}</p>
              </div>
            ))}
          </div>

          <div className="sub-section-card">
            <h4 className="sub-section-title">Organizational Experience</h4>
            {organizationalExperiences.map((org, idx) => (
              <div key={idx} className="mini-record">
                <div className="mini-record-header">
                  <strong>{org.title}</strong>
                  <span className="mini-date">{org.date}</span>
                </div>
                <p className="mini-org">{org.organization}</p>
                <p className="mini-desc">{org.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
