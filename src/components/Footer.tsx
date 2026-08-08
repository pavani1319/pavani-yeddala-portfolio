import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Linkedin, Github, Code, Mail, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-[var(--color-bg)] border-t border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)] text-white flex items-center justify-center font-bold text-base shadow-sm">
              PY
            </div>
            <div>
              <span className="font-bold text-sm text-[var(--color-text-main)] block">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-xs text-[var(--color-text-subtle)]">
                Data Analyst · {PERSONAL_INFO.tagline}
              </span>
            </div>
          </div>

          {/* Nav Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold">
            <a href="#about" className="hover:text-[var(--color-primary)] transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-[var(--color-primary)] transition-colors">
              Skills
            </a>
            <a href="#experience" className="hover:text-[var(--color-primary)] transition-colors">
              Experience
            </a>
            <a href="#projects" className="hover:text-[var(--color-primary)] transition-colors">
              Projects
            </a>
            <a href="#certifications" className="hover:text-[var(--color-primary)] transition-colors">
              Certifications
            </a>
            <a href="#contact" className="hover:text-[var(--color-primary)] transition-colors">
              Contact
            </a>
          </div>

          {/* Social Icons & Back to top */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:text-[#0A66C2] transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:text-[var(--color-text-main)] transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.leetcode}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:text-amber-500 transition-colors"
              title="LeetCode"
            >
              <Code className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              id="footer-back-to-top"
              className="p-2 rounded-lg bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] transition-colors ml-2"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Copyright Line */}
        <div className="pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[var(--color-text-subtle)] gap-2">
          <span>
            © 2026 {PERSONAL_INFO.name}. All rights reserved. Designed for Data Analytics excellence.
          </span>
          <span className="font-mono">
            Derived from BloomHer Color Architecture · WCAG AA Compliant
          </span>
        </div>
      </div>
    </footer>
  );
};
