import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RecruiterBar } from './components/RecruiterBar';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { ProjectModal } from './components/ProjectModal';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { AtsResumeModal } from './components/AtsResumeModal';
import { Contact } from './components/Contact';
import { DeploymentGuideModal } from './components/DeploymentGuideModal';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { ProjectItem } from './types';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved) return saved === 'dark';
      return true; // Default to dark for Bento Grid aesthetic
    }
    return true;
  });

  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedRecruiterRole, setSelectedRecruiterRole] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isAtsResumeOpen, setIsAtsResumeOpen] = useState<boolean>(false);
  const [isDeploymentGuideOpen, setIsDeploymentGuideOpen] = useState<boolean>(false);

  // Sync dark mode class on html root element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('portfolio-theme', 'light');
    }
  }, [darkMode]);

  // Track active section on scroll
  useEffect(() => {
    const sectionIds = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 flex flex-col selection:bg-blue-600 selection:text-white transition-colors duration-200">
      {/* Top Sticky Navigation */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenAtsResume={() => setIsAtsResumeOpen(true)}
        onOpenDeploymentGuide={() => setIsDeploymentGuideOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onOpenAtsResume={() => setIsAtsResumeOpen(true)}
          onSelectRecruiterRole={(roleId) => setSelectedRecruiterRole(roleId)}
        />

        {/* Recruiter Toolkit Bar */}
        <RecruiterBar
          selectedFilter={selectedRecruiterRole}
          onSelectFilter={(filterId) => setSelectedRecruiterRole(filterId)}
        />

        {/* About Section */}
        <About />

        {/* Skills Matrix Section */}
        <Skills selectedRoleFilter={selectedRecruiterRole} />

        {/* Featured Projects & NLP Case Studies */}
        <Projects
          onSelectProject={(proj) => setSelectedProject(proj)}
          selectedRoleFilter={selectedRecruiterRole}
        />

        {/* Professional Experience Section */}
        <Experience />

        {/* Education & Certifications Section */}
        <Education />

        {/* Direct Contact & Message Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer
        onOpenAtsResume={() => setIsAtsResumeOpen(true)}
        onOpenDeploymentGuide={() => setIsDeploymentGuideOpen(true)}
      />

      {/* Floating Scroll To Top Button */}
      <ScrollToTop />

      {/* Interactive Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* ATS Resume Viewer & Print Generator Modal */}
      <AtsResumeModal
        isOpen={isAtsResumeOpen}
        onClose={() => setIsAtsResumeOpen(false)}
      />

      {/* Deployment & Setup Guide Modal */}
      <DeploymentGuideModal
        isOpen={isDeploymentGuideOpen}
        onClose={() => setIsDeploymentGuideOpen(false)}
      />
    </div>
  );
}
