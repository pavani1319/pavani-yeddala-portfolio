import React from 'react';
import { EDUCATION } from '../data/portfolioData';
import { GraduationCap, Calendar, MapPin, Award, CheckCircle2 } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section className="py-20 bg-[var(--color-bg)] border-t border-[var(--color-border)]" id="education">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--color-primary-light)] flex items-center gap-1.5">
            <GraduationCap className="w-3.5 h-3.5" />
            Academic Foundation
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[var(--color-text-main)] tracking-tight">
            Education History
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--color-text-muted)]">
            Rigorous Computer Science curriculum specializing in database systems, algorithms, and analytical mathematics.
          </p>
          <div className="mt-3 w-16 h-1 bg-[var(--color-primary)] rounded-full" />
        </div>

        {/* Education Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {EDUCATION.map((edu) => (
            <div
              key={edu.id}
              className="p-8 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-all shadow-2xs space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header Meta */}
                <div className="flex items-center justify-between pb-4 border-b border-[var(--color-border)]">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                    {edu.status}
                  </span>
                  <span className="text-xs font-semibold text-[var(--color-text-subtle)] flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                    {edu.period}
                  </span>
                </div>

                {/* Degree & Institution */}
                <div>
                  <h3 className="text-xl font-bold text-[var(--color-text-main)]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-semibold text-[var(--color-primary)] mt-1 flex items-center gap-1.5">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-[var(--color-text-subtle)] mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[var(--color-primary)]" />
                    {edu.location}
                  </p>
                </div>

                {/* Academic Grade Badge */}
                <div className="p-3.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] flex items-center justify-between">
                  <span className="text-xs text-[var(--color-text-subtle)] font-medium">
                    Academic Evaluation
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-[var(--color-primary)]" />
                    <span className="text-sm font-bold text-[var(--color-text-main)] font-mono">
                      {edu.grade}
                    </span>
                    <span className="text-[10px] text-[var(--color-text-subtle)]">
                      ({edu.gradeLabel})
                    </span>
                  </div>
                </div>

                {/* Highlights List */}
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-bold text-[var(--color-text-subtle)] uppercase tracking-wider block">
                    Academic Focus:
                  </span>
                  <ul className="space-y-1.5 text-xs text-[var(--color-text-muted)]">
                    {edu.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
