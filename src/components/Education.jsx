import React from 'react';
import UnivImage from '../assets/uper.webp';

const Education = () => {
  return (
    <section className="education" id="education">
      <div className="education-container">
        <div className="education-content">
          <h3 className="section-title">Education &amp; Core Competencies</h3>
          <p className="education-lead">
            <strong>Bachelor of Computer Science · Graduated September 2026 · GPA 3.18 / 4.00</strong>
          </p>
          <p className="education-paragraph">
            Graduated from <strong>Universitas Pertamina, Jakarta</strong> (2022 – Sep 2026). My
            undergraduate thesis, <strong>FARMEase</strong>, is a web-based sheep farm management
            information system built for Say Hi Agro Farm in Muaro Jambi, verified with 143 test
            scenarios across unit, integration, and system levels.
          </p>

          <div className="education-grid">
            <div className="education-column">
              <h4>Relevant Coursework &amp; Technical Focus</h4>
              <ul className="education-list">
                <li>Web Programming &amp; REST API Design</li>
                <li>Database Design (PostgreSQL, MySQL, Redis)</li>
                <li>Operating Systems &amp; Computer Networks</li>
                <li>Project Management &amp; SRS/SDD Documentation</li>
                <li>Machine Learning &amp; Data Visualization</li>
                <li>Unit &amp; Integration Testing</li>
              </ul>
            </div>
            <div className="education-column">
              <h4>Soft Skills &amp; Work Practices</h4>
              <ul className="education-list">
                <li>Analytical Thinking &amp; Problem Solving</li>
                <li>Extending &amp; Refactoring Existing Codebases</li>
                <li>Requirements Gathering with Real Clients</li>
                <li>Team Collaboration &amp; Git Workflows</li>
                <li>Technical Documentation &amp; Meeting Minutes</li>
                <li>Willingness to Learn &amp; Clear Communication</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="education-badge">
          <div className="badge-icon">
            <img src={UnivImage} alt="Universitas Pertamina" />
          </div>
          <p className="badge-text">Universitas Pertamina</p>
          <p className="badge-subtext">B.Sc. Computer Science (2022 – 2026)</p>
          <span className="badge-gpa">GPA 3.18 / 4.00</span>
        </div>
      </div>
    </section>
  );
};

export default Education;
