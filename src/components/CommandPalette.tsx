import React, { useState, useEffect } from 'react';
import { Search, X, FileText, Sun, Moon, ArrowRight, Layers, Award, Briefcase, GraduationCap, Github } from 'lucide-react';
import { PROJECTS, PERSONAL_INFO } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onOpenResumeModal: () => void;
  onSelectProject: (projectId: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onToggleTheme,
  onOpenResumeModal,
  onSelectProject,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Trigger open via parent
          const btn = document.getElementById('cmd-palette-btn');
          if (btn) btn.click();
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sectionLinks = [
    { name: 'About Pavani', href: '#about', icon: <ArrowRight className="w-4 h-4" /> },
    { name: 'Technical Skills Matrix', href: '#skills', icon: <Layers className="w-4 h-4" /> },
    { name: 'Work Experience & Internship', href: '#experience', icon: <Briefcase className="w-4 h-4" /> },
    { name: 'Featured Case Studies', href: '#projects', icon: <Layers className="w-4 h-4" /> },
    { name: 'Certifications & Badges', href: '#certifications', icon: <Award className="w-4 h-4" /> },
    { name: 'Education History', href: '#education', icon: <GraduationCap className="w-4 h-4" /> },
    { name: 'GitHub & LeetCode Stats', href: '#github-stats', icon: <Github className="w-4 h-4" /> },
  ];

  const matchingProjects = PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.techStack.some((t) => t.toLowerCase().includes(query.toLowerCase())) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      id="command-palette-overlay"
    >
      <div className="relative w-full max-w-xl bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-2xl overflow-hidden">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--color-border)]">
          <Search className="w-5 h-5 text-[var(--color-primary)] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, skills, certifications... (Press Esc to close)"
            className="w-full bg-transparent text-sm text-[var(--color-text-main)] placeholder-[var(--color-text-subtle)] focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-3 max-h-96 overflow-y-auto space-y-4 text-xs">
          {/* Quick Actions */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-[var(--color-text-subtle)] uppercase tracking-wider px-2">
              Quick Actions
            </span>

            <button
              onClick={() => {
                onClose();
                onOpenResumeModal();
              }}
              className="flex items-center justify-between w-full px-3 py-2 rounded-lg hover:bg-[var(--color-bg)] text-[var(--color-text-main)] transition-colors"
            >
              <div className="flex items-center gap-2 font-semibold">
                <FileText className="w-4 h-4 text-[var(--color-primary)]" />
                <span>Download / View Official Resume</span>
              </div>
              <span className="text-[10px] text-[var(--color-text-subtle)]">PDF</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onToggleTheme();
              }}
              className="flex items-center justify-between w-full px-3 py-2 rounded-lg hover:bg-[var(--color-bg)] text-[var(--color-text-main)] transition-colors"
            >
              <div className="flex items-center gap-2 font-semibold">
                <Sun className="w-4 h-4 text-amber-500" />
                <span>Toggle Color Theme (BloomHer vs Dark Onyx)</span>
              </div>
            </button>
          </div>

          {/* Jump to Sections */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-[var(--color-text-subtle)] uppercase tracking-wider px-2">
              Jump to Section
            </span>
            {sectionLinks.map((sec) => (
              <a
                key={sec.name}
                href={sec.href}
                onClick={onClose}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-[var(--color-bg)] text-[var(--color-text-main)] font-semibold transition-colors"
              >
                <span className="text-[var(--color-primary)]">{sec.icon}</span>
                <span>{sec.name}</span>
              </a>
            ))}
          </div>

          {/* Case Studies */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-[var(--color-text-subtle)] uppercase tracking-wider px-2">
              Case Studies ({matchingProjects.length})
            </span>
            {matchingProjects.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  onClose();
                  onSelectProject(p.id);
                }}
                className="flex items-center justify-between w-full px-3 py-2 rounded-lg hover:bg-[var(--color-bg)] text-left transition-colors"
              >
                <div>
                  <span className="font-bold text-[var(--color-text-main)] block">
                    {p.title}
                  </span>
                  <span className="text-[10px] text-[var(--color-text-subtle)]">
                    {p.category} · {p.techStack.join(', ')}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-[var(--color-primary)] font-mono">
                  {p.keyImpactMetric}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
