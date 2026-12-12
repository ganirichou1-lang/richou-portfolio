import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import HelloSection from './components/HelloSection.jsx';
import MarqueeBanner from './components/MarqueeBanner.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import ContactFooter from './components/ContactFooter.jsx';

export default function App() {
  const [activeFilter, setActiveFilter] = useState('all');
  // Disimpan di sini agar kartu project bisa dibuka dari roda kartu di hero maupun dari grid
  const [selectedProject, setSelectedProject] = useState(null);

  const handleSkillJump = (filterId) => {
    setActiveFilter(filterId || 'all');
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Navbar />
      <main className="page">
        <Hero onOpenProject={setSelectedProject} />
        <HelloSection onSelectSkillFilter={handleSkillJump} />
        <MarqueeBanner />
        <ProjectsSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
        <ContactFooter />
      </main>
    </>
  );
}
