import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import { Certifications } from './components/Certifications';
import { CertificateModal } from './components/CertificateModal';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { GithubStats } from './components/GithubStats';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { ResumeModal } from './components/ResumeModal';
import { CommandPalette } from './components/CommandPalette';
import { RecruiterBot } from './components/RecruiterBot';
import { Footer } from './components/Footer';
import { PROJECTS, CERTIFICATIONS } from './data/portfolioData';
import { ProjectCaseStudy, Certification } from './types';
import { HelpCircle, X, Command } from 'lucide-react';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState<boolean>(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [shortcutsOpen, setShortcutsOpen] = useState<boolean>(false);

  // Sync dark class on html document
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Global Keyboard Shortcuts Overlay trigger with "?"
  useEffect(() => {
    const handleGlobalKeys = (e: KeyboardEvent) => {
      if (
        e.key === '?' &&
        !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)
      ) {
        setShortcutsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeys);
    return () => window.removeEventListener('keydown', handleGlobalKeys);
  }, []);

  const handleSelectProjectById = (projectId: string) => {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (project) {
      setSelectedProject(project);
    }
  };

  const handleSelectCertById = (certId: string) => {
    const cert = CERTIFICATIONS.find((c) => c.id === certId);
    if (cert) {
      setSelectedCert(cert);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text-main)] transition-colors duration-300">
      {/* Top Header Navbar */}
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenResumeModal={() => setResumeModalOpen(true)}
      />

      {/* Main Portfolio Sections */}
      <main>
        <Hero onOpenResumeModal={() => setResumeModalOpen(true)} />
        <About />
        <Skills />
        <Experience
          onSelectProject={handleSelectProjectById}
          onOpenCertificateModal={handleSelectCertById}
        />
        <Projects onSelectProject={(project) => setSelectedProject(project)} />
        <Certifications onSelectCert={(cert) => setSelectedCert(cert)} />
        <Achievements />
        <Education />
        <GithubStats />
        <Testimonials />
        <Contact onOpenResumeModal={() => setResumeModalOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating AI Recruiter Chatbot */}
      <RecruiterBot />

      {/* Keyboard Shortcuts Trigger Overlay Helper Button */}
      <button
        onClick={() => setShortcutsOpen(true)}
        id="keyboard-shortcuts-overlay-btn"
        className="fixed bottom-6 left-6 z-30 p-2.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] shadow-md transition-all"
        title="Keyboard Shortcuts (?)"
      >
        <HelpCircle className="w-5 h-5" />
      </button>

      {/* Keyboard Shortcuts Overlay Dialog */}
      {shortcutsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="p-6 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--color-border)]">
              <h3 className="font-bold text-base text-[var(--color-text-main)] flex items-center gap-2">
                <Command className="w-4 h-4 text-[var(--color-primary)]" />
                Keyboard Shortcuts
              </h3>
              <button
                onClick={() => setShortcutsOpen(false)}
                className="p-1 rounded-lg border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center p-2 rounded bg-[var(--color-bg)]">
                <span className="font-medium text-[var(--color-text-main)]">Search Portfolio</span>
                <kbd className="px-2 py-0.5 rounded bg-[var(--color-surface)] border border-[var(--color-border)] font-mono">⌘ + K</kbd>
              </div>
              <div className="flex justify-between items-center p-2 rounded bg-[var(--color-bg)]">
                <span className="font-medium text-[var(--color-text-main)]">Keyboard Shortcuts Help</span>
                <kbd className="px-2 py-0.5 rounded bg-[var(--color-surface)] border border-[var(--color-border)] font-mono">?</kbd>
              </div>
              <div className="flex justify-between items-center p-2 rounded bg-[var(--color-bg)]">
                <span className="font-medium text-[var(--color-text-main)]">Close Modals / Drawers</span>
                <kbd className="px-2 py-0.5 rounded bg-[var(--color-surface)] border border-[var(--color-border)] font-mono">Esc</kbd>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenCertificateModal={handleSelectCertById}
      />

      <CertificateModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onToggleTheme={() => setIsDark(!isDark)}
        onOpenResumeModal={() => setResumeModalOpen(true)}
        onSelectProject={handleSelectProjectById}
      />
    </div>
  );
}
