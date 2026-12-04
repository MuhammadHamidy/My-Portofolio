import React from 'react';

const Header = ({ onNavigate, isDetailPage }) => {
  const handleLinkClick = (e, sectionId) => {
    e.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <header className="header">
      <a
        href="#about"
        className="header-logo"
        onClick={(e) => handleLinkClick(e, 'about')}
      >
        M. Mu&apos;ammal Hamidy
      </a>
      <nav className="nav">
        <a href="#about" className="nav-link" onClick={(e) => handleLinkClick(e, 'about')}>
          About
        </a>
        <a
          href="#projects"
          className={`nav-link ${isDetailPage ? 'active' : ''}`}
          onClick={(e) => handleLinkClick(e, 'projects')}
        >
          Projects
        </a>
        <a href="#experience" className="nav-link" onClick={(e) => handleLinkClick(e, 'experience')}>
          Experience
        </a>
        <a href="#education" className="nav-link" onClick={(e) => handleLinkClick(e, 'education')}>
          Education
        </a>
        <a href="#contact" className="nav-link" onClick={(e) => handleLinkClick(e, 'contact')}>
          Contact
        </a>
      </nav>
    </header>
  );
};

export default Header;
