import React from 'react';
import htmlIcon from '../assets/html.png';
import cssIcon from '../assets/css.png';
import jsIcon from '../assets/js.png';
import phpIcon from '../assets/php.png';
import laravelIcon from '../assets/laravel.png';
import tailwindIcon from '../assets/tailwind.png';
import flutterIcon from '../assets/flutter.png';
import pythonIcon from '../assets/py.png';
import mysqlIcon from '../assets/mysql.png';
import firebaseIcon from '../assets/firebase.png';
import gitIcon from '../assets/git.png';
import figmaIcon from '../assets/figma.png';
import linuxIcon from '../assets/linux.png';
import reactIcon from '../assets/react.svg';

const TechStack = () => {
  const techStack = [
    { name: 'Go (Fiber)', badge: 'GO', color: '#00ADD8' },
    { name: 'Laravel', icon: laravelIcon },
    { name: 'PHP', icon: phpIcon },
    { name: 'PostgreSQL', badge: 'PG', color: '#336791' },
    { name: 'MySQL', icon: mysqlIcon },
    { name: 'Redis', badge: 'RD', color: '#DC382D' },
    { name: 'RabbitMQ', badge: 'MQ', color: '#FF6600' },
    { name: 'Vue.js', badge: 'VUE', color: '#42B883' },
    { name: 'Next.js', badge: 'NXT', color: '#E9E3DD' },
    { name: 'React', icon: reactIcon },
    { name: 'TypeScript', badge: 'TS', color: '#3178C6' },
    { name: 'JavaScript', icon: jsIcon },
    { name: 'Tailwind CSS', icon: tailwindIcon },
    { name: 'HTML', icon: htmlIcon },
    { name: 'CSS', icon: cssIcon },
    { name: 'Docker', badge: 'DKR', color: '#2496ED' },
    { name: 'Git & GitHub', icon: gitIcon },
    { name: 'Linux (Ubuntu)', icon: linuxIcon },
    { name: 'Flutter', icon: flutterIcon },
    { name: 'Firebase', icon: firebaseIcon },
    { name: 'Python', icon: pythonIcon },
    { name: 'Power BI', badge: 'PBI', color: '#F2C811' },
    { name: 'Figma', icon: figmaIcon }
  ];

  const duplicatedTechStack = [...techStack, ...techStack];

  return (
    <section className="tech-stack" aria-label="Technical Skills">
      <div className="tech-scroll-container">
        {duplicatedTechStack.map((tech, index) => (
          <div key={index} className="tech-item">
            <div className="tech-icon">
              {tech.icon ? (
                <img src={tech.icon} alt={tech.name} />
              ) : (
                <span
                  className="tech-monogram"
                  style={{ borderColor: tech.color, color: tech.color }}
                >
                  {tech.badge}
                </span>
              )}
            </div>
            <span className="tech-name">{tech.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
