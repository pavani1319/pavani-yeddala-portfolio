import React from 'react';
import { WORK_EXPERIENCES } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, ExternalLink, Award, FileText, CheckCircle2 } from 'lucide-react';

interface ExperienceProps {
  onSelectProject: (projectId: string) => void;
  onOpenCertificateModal: (certId: string) => void;
}

export const Experience: React.FC<ExperienceProps> = ({
  onSelectProject,
  onOpenCertificateModal,
}) => {
  return (
    <section className="py-20 bg-[var(--color-bg)] border-t border-[var(--color-border)]" id="experience">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--color-primary-light)]">
            Professional Experience
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[var(--color-text-main)] tracking-tight">
            Work History & Internship
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--color-text-muted)]">
            Real-world data analytics experience producing client deliverables and institutional reports.
          </p>
          <div className="mt-3 w-16 h-1 bg-[var(--color-primary)] rounded-full" />
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-8 border-l-2 border-[var(--color-border)] space-y-12">
          {WORK_EXPERIENCES.map((exp) => (
            <div key={exp.id} className="relative group">
              {/* Timeline Dot Marker */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center ring-4 ring-[var(--color-bg)] shadow-sm">
                <Briefcase className="w-3 h-3" />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-2xs hover:border-[var(--color-primary)] transition-all">
                {/* Header Meta */}
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[var(--color-border)]">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[var(--color-primary-light)] text-[var(--color-primary)] mb-1">
                      {exp.type}
                    </span>
                    <h3 className="text-xl font-bold text-[var(--color-text-main)]">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-[var(--color-primary)] flex items-center gap-1.5 mt-0.5">
                      {exp.company}
                      <span className="text-xs font-normal text-[var(--color-text-subtle)]">
                        ({exp.platform})
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-col items-start sm:items-end text-xs text-[var(--color-text-subtle)] space-y-1 font-medium">
                    <span className="flex items-center gap-1.5 text-[var(--color-text-main)] font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                      {exp.period} ({exp.duration})
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Responsibilities List */}
                <div className="mt-5 space-y-2.5">
                  <h4 className="text-xs font-bold text-[var(--color-text-subtle)] uppercase tracking-wider">
                    Key Achievements & Contributions:
                  </h4>
                  <ul className="space-y-2 text-sm text-[var(--color-text-muted)]">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Internship Key Deliverable Highlight Card */}
                <div className="mt-6 p-4 rounded-xl bg-[var(--color-primary-light)]/60 border border-[var(--color-border)] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold text-[var(--color-primary)] uppercase tracking-wider flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" />
                      Featured Internship Deliverable
                    </span>
                    <h5 className="text-sm font-bold text-[var(--color-text-main)] mt-0.5">
                      {exp.keyDeliverable.title}
                    </h5>
                    <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                      {exp.keyDeliverable.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onSelectProject(exp.keyDeliverable.projectId)}
                      id="view-internship-project-btn"
                      className="px-3.5 py-2 rounded-lg bg-[var(--color-primary)] text-white text-xs font-semibold hover:bg-[var(--color-primary-hover)] transition-colors shadow-2xs flex items-center gap-1.5"
                    >
                      <span>View Case Study</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onOpenCertificateModal('zyphotek-internship-cert')}
                      id="view-internship-cert-btn"
                      className="px-3.5 py-2 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-main)] hover:border-[var(--color-primary)] text-xs font-semibold transition-colors flex items-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                      <span>View Certificate</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
