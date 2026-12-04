import React, { useState, useEffect, useCallback } from 'react';
import SpaceBackground from './components/SpaceBackground';
import Header from './components/Header';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import ProjectDetail from './components/ProjectDetail';

const getProjectSlugFromHash = () => {
  const hash = window.location.hash || '';
  const match = hash.match(/^#\/project\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
};

const App = () => {
  const [selectedProjectSlug, setSelectedProjectSlug] = useState(getProjectSlugFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setSelectedProjectSlug(getProjectSlugFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openProject = useCallback((slug) => {
    window.location.hash = `/project/${slug}`;
    setSelectedProjectSlug(slug);
  }, []);

  const goHomeAndScroll = useCallback((sectionId) => {
    if (selectedProjectSlug) {
      window.location.hash = sectionId ? `#${sectionId}` : '';
      setSelectedProjectSlug(null);
      if (sectionId) {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedProjectSlug]);

  return (
    <div className="app-shell">
      <SpaceBackground />
      <Header onNavigate={goHomeAndScroll} isDetailPage={Boolean(selectedProjectSlug)} />

      {selectedProjectSlug ? (
        <>
          <ProjectDetail
            slug={selectedProjectSlug}
            onBack={() => goHomeAndScroll('projects')}
            onSelectProject={openProject}
          />
          <Contact />
        </>
      ) : (
        <>
          <Hero onNavigate={goHomeAndScroll} />
          <TechStack />
          <Projects onSelectProject={openProject} />
          <Experience onSelectProject={openProject} />
          <Education />
          <Contact />
        </>
      )}
    </div>
  );
};

export default App;
