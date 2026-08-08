import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCaseStudy } from '../types';
import { ArrowUpRight, Github, FileText, CheckCircle2, Sparkles, Filter, Layers } from 'lucide-react';

interface ProjectsProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Machine Learning', 'BI & Dashboards', 'Exploratory Analysis'];

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section className="py-20 bg-[var(--color-surface)] border-t border-[var(--color-border)]" id="projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--color-primary-light)] flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            Case Studies
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[var(--color-text-main)] tracking-tight">
            Featured Analytics Projects
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--color-text-muted)]">
            Detailed case studies showcasing data scrubbing, SQL modeling, Power BI dashboard design, and ML classification.
          </p>
          <div className="mt-3 w-16 h-1 bg-[var(--color-primary)] rounded-full" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12" id="project-filter-buttons">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-2xs ${
                selectedCategory === cat
                  ? 'bg-[var(--color-primary)] text-white shadow-md'
                  : 'bg-[var(--color-bg)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] border border-[var(--color-border)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col justify-between rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-all duration-300 shadow-2xs hover:shadow-lg group overflow-hidden"
            >
              <div>
                {/* Top Banner & Metric Badge */}
                <div className="p-6 border-b border-[var(--color-border)] bg-[var(--color-surface)] relative">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                      {project.category}
                    </span>

                    {project.featured && (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/60 px-2 py-0.5 rounded-full border border-amber-300/40">
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        Featured
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-[var(--color-text-main)] group-hover:text-[var(--color-primary)] transition-colors">
                    {project.title}
                  </h3>

                  {/* Highlight Metric Pill */}
                  <div className="mt-4 p-3 rounded-xl bg-[var(--color-primary-light)]/60 border border-[var(--color-border)] flex items-center justify-between">
                    <div>
                      <span className="text-xs text-[var(--color-text-subtle)] block">Key Result</span>
                      <span className="text-xs font-bold text-[var(--color-text-main)]">
                        {project.keyImpactLabel}
                      </span>
                    </div>
                    <span className="text-lg font-extrabold text-[var(--color-primary)] font-mono">
                      {project.keyImpactMetric}
                    </span>
                  </div>
                </div>

                {/* Card Description */}
                <div className="p-6 space-y-4">
                  <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed line-clamp-3">
                    {project.shortDescription}
                  </p>

                  {/* Key Deliverable Highlights */}
                  <div className="space-y-1.5 pt-2">
                    <span className="text-[11px] font-bold text-[var(--color-text-subtle)] uppercase tracking-wider block">
                      Core Scope:
                    </span>
                    {project.keyFeatures.slice(0, 2).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[var(--color-text-muted)]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-[var(--color-surface)] border border-[var(--color-border)] text-[11px] font-medium text-[var(--color-text-subtle)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer CTAs (NO Dead Live Demo links!) */}
              <div className="p-6 pt-0 flex items-center justify-between gap-3">
                <button
                  onClick={() => onSelectProject(project)}
                  id={`view-case-study-${project.id}`}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold shadow-2xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    id={`view-code-${project.id}`}
                    className="p-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:border-[var(--color-primary)] transition-colors"
                    title="View Source Code on GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                ) : (
                  <a
                    href="#contact"
                    id={`download-report-${project.id}`}
                    className="p-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-colors"
                    title="Request Internship Report"
                  >
                    <FileText className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
