import React from 'react';
import profileImage from '../assets/foto_profiles.jpeg';

const Hero = ({ onNavigate }) => {
  return (
    <section className="hero" id="about">
      <div className="hero-content">
        <div className="hero-badge-row">
          <span className="hero-status-pill">Junior Backend &amp; Full Stack Developer</span>
          <span className="hero-location-pill">Jakarta Pusat &amp; Sidoarjo, Indonesia</span>
        </div>

        <h2 className="hero-title">
          Building Reliable<br />
          Web Systems &amp; APIs
        </h2>

        <p className="hero-subtitle">
          B.Sc. Computer Science · Universitas Pertamina (GPA 3.18 / 4.00)
        </p>

        <p className="hero-description">
          Computer Science graduate from Universitas Pertamina with hands-on experience building
          REST APIs and backend services using <strong>Go (Fiber)</strong> and <strong>Laravel</strong>,
          working with <strong>PostgreSQL</strong>, <strong>MySQL</strong>, <strong>Redis</strong>,
          and <strong>RabbitMQ</strong>, and connecting them to <strong>Vue.js</strong> and{' '}
          <strong>Next.js</strong> frontends across two internships, internal school systems, and a
          real-client thesis project verified with 143 test scenarios.
        </p>

        <div className="hero-actions">
          <button
            type="button"
            className="hero-btn primary"
            onClick={() => onNavigate('projects')}
          >
            Explore Projects →
          </button>
          <button
            type="button"
            className="hero-btn secondary"
            onClick={() => onNavigate('contact')}
          >
            Contact Me
          </button>
        </div>
      </div>

      <div className="hero-image">
        <div className="profile-image">
          <img src={profileImage} alt="M. Mu'ammal Hamidy" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
