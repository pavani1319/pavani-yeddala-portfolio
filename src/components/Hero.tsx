import React from 'react';
import { FileText, ArrowRight, Linkedin, Github, Mail, Code, MapPin, Sparkles, Database, BarChart2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden" id="hero-section">
      {/* Decorative Background Gradient Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[var(--color-accent)]/30 to-[var(--color-primary-light)]/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-[var(--color-accent-gold)]/10 rounded-full blur-2xl pointer-events-none -z-10" />

      {/* Abstract Subtle Chart Pattern Backdrop */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none -z-10 bg-[radial-gradient(#824453_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & Positioning */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
            {/* Open for Roles Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xs">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold text-[var(--color-text-main)] tracking-wide">
                Data Analyst · Open for Opportunities
              </span>
            </div>

            {/* Main Headline */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--color-text-main)] tracking-tight leading-[1.1]">
                Hi, I'm <span className="text-[var(--color-primary)]">{PERSONAL_INFO.name}</span>
              </h1>
              <p className="mt-2 text-xl sm:text-2xl font-semibold text-[var(--color-primary)] opacity-90 tracking-tight">
                "{PERSONAL_INFO.tagline}"
              </p>
            </div>

            {/* Core Narrative / Business Impact Subtitle */}
            <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed max-w-2xl font-normal">
              Final-year Computer Science student specializing in Data Analytics. I bridge technical execution in <strong className="text-[var(--color-text-main)] font-semibold">SQL, Python, Power BI</strong>, and machine learning with business domain thinking to translate complex data into actionable decisions.
            </p>

            {/* Narrative Quote Highlight */}
            <div className="p-4 rounded-xl bg-[var(--color-primary-light)] border-l-4 border-[var(--color-primary)] text-sm font-medium text-[var(--color-text-main)] italic w-full max-w-2xl shadow-2xs">
              "{PERSONAL_INFO.narrativeQuote}"
            </div>

            {/* Location & Quick Info */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[var(--color-text-subtle)]">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                {PERSONAL_INFO.location}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                SQL & Power BI Specialist
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <BarChart2 className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                7,000+ Records Analyzed
              </span>
            </div>

            {/* Action Buttons (CTAs) */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <a
                href="#projects"
                id="hero-view-projects-btn"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.25 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all active:scale-98"
              >
                <span>View Case Studies</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResumeModal}
                id="hero-download-resume-btn"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.25 rounded-xl border border-[var(--color-border)] hover:border-[var(--color-primary)] bg-[var(--color-surface)] text-[var(--color-text-main)] hover:text-[var(--color-primary)] text-sm font-semibold shadow-2xs transition-all active:scale-98"
              >
                <FileText className="w-4 h-4 text-[var(--color-primary)]" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social Links Bar */}
            <div className="flex items-center gap-3 pt-4 border-t border-[var(--color-border)] w-full">
              <span className="text-xs font-semibold text-[var(--color-text-subtle)] uppercase tracking-wider">
                Connect:
              </span>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                id="hero-linkedin-link"
                className="p-2 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[#0A66C2] hover:border-[#0A66C2] transition-colors"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                id="hero-github-link"
                className="p-2 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:border-[var(--color-text-main)] transition-colors"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.leetcode}
                target="_blank"
                rel="noreferrer"
                id="hero-leetcode-link"
                className="p-2 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-amber-500 hover:border-amber-500 transition-colors"
                title="LeetCode Profile"
              >
                <Code className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                id="hero-email-link"
                className="p-2 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-colors"
                title="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Profile Photo Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group max-w-sm w-full">
              {/* Decorative Frame Border Glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent-gold)] rounded-3xl blur-md opacity-30 group-hover:opacity-50 transition duration-500 pointer-events-none" />

              {/* Main Photo Card Container */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-[var(--color-border)] bg-[var(--color-surface)] p-3 shadow-xl">
                <div className="relative aspect-4/5 rounded-xl overflow-hidden bg-stone-100">
                  <img
                    src={PERSONAL_INFO.avatarUrl}
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
                    loading="eager"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-text-main)]/70 via-transparent to-transparent opacity-80" />

                  {/* Overlay Name & Role Pill */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-black/40 backdrop-blur-md border border-white/20 text-white">
                    <p className="font-bold text-base">{PERSONAL_INFO.name}</p>
                    <p className="text-xs text-stone-200 font-medium">B.E. CSE Student</p>
                    <div className="mt-2 flex items-center text-[11px] border-t border-white/10 pt-1.5">
                      <span className="font-semibold text-white">Prathyusha Eng. College</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Highlights Bar below Hero */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4" id="hero-highlights-grid">
          {PERSONAL_INFO.quickHighlights.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-2xs hover:border-[var(--color-primary)] transition-all group"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-[var(--color-primary)] tracking-tight group-hover:scale-105 transition-transform origin-left">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-[var(--color-text-main)] mt-1">
                {stat.label}
              </div>
              <div className="text-[11px] text-[var(--color-text-subtle)] mt-0.5">
                {stat.subtext}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
