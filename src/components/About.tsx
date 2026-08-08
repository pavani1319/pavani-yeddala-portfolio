import React from 'react';
import { Target, Layers, PieChart, CheckCircle2, GraduationCap, Building, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section className="py-20 bg-[var(--color-bg)] border-t border-[var(--color-border)]" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--color-primary-light)]">
            About Me
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[var(--color-text-main)] tracking-tight">
            Bridging Technical Execution with Business Thinking
          </h2>
          <div className="mt-3 w-16 h-1 bg-[var(--color-primary)] rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-2xs space-y-4">
              <h3 className="text-xl font-bold text-[var(--color-text-main)]">
                The Story Behind the Data
              </h3>
              <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                As a Computer Science undergraduate at Prathyusha Engineering College in Chennai, I discovered early on that data is only as valuable as the decisions it enables. Rather than learning tools like SQL or Python in isolation, I focus on the business questions behind every dataset.
              </p>
              <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                Through my <strong className="text-[var(--color-text-main)]">Data Analytics Internship at Zyphotek Technology Solutions</strong>, I worked across the complete data lifecycle — cleaning multi-departmental records, engineering DAX measures in Power BI, and delivering actionable placement support insights directly to stakeholders.
              </p>
              <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                Whether it is predicting telecom churn with <strong className="text-[var(--color-text-main)]">81.55% accuracy in Python</strong> or modeling retail revenue in Power BI, my goal is always to deliver clear, confident, and data-backed direction.
              </p>
            </div>

            {/* Core Values / Approach Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-all">
                <div className="w-9 h-9 rounded-lg bg-[var(--color-primary-light)] text-[var(--color-primary)] flex items-center justify-center mb-3">
                  <Target className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-[var(--color-text-main)]">
                  Business First
                </h4>
                <p className="text-xs text-[var(--color-text-subtle)] mt-1 leading-normal">
                  Starting with stakeholder intent, ROI, and key retention metrics.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-all">
                <div className="w-9 h-9 rounded-lg bg-[var(--color-primary-light)] text-[var(--color-primary)] flex items-center justify-center mb-3">
                  <Layers className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-[var(--color-text-main)]">
                  End-to-End Rigor
                </h4>
                <p className="text-xs text-[var(--color-text-subtle)] mt-1 leading-normal">
                  SQL CTEs, missing value scrubbing, feature engineering, and modeling.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-all">
                <div className="w-9 h-9 rounded-lg bg-[var(--color-primary-light)] text-[var(--color-primary)] flex items-center justify-center mb-3">
                  <PieChart className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-[var(--color-text-main)]">
                  Executive Storytelling
                </h4>
                <p className="text-xs text-[var(--color-text-subtle)] mt-1 leading-normal">
                  Low-cognitive-load Power BI dashboards designed for non-technical leadership.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Facts Sidebar Card */}
          <div className="lg:col-span-5">
            <div className="p-6 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-md space-y-5">
              <h3 className="text-lg font-bold text-[var(--color-text-main)] pb-3 border-b border-[var(--color-border)] flex items-center gap-2">
                <Award className="w-5 h-5 text-[var(--color-primary)]" />
                Quick Snapshot
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[var(--color-primary-light)] text-[var(--color-primary)] mt-0.5">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-[var(--color-text-subtle)] font-medium">Education</span>
                    <p className="text-sm font-semibold text-[var(--color-text-main)]">
                      B.E. Computer Science & Engineering
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      Prathyusha Engineering College · CGPA 8.1 (2023–2027)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[var(--color-primary-light)] text-[var(--color-primary)] mt-0.5">
                    <Building className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-[var(--color-text-subtle)] font-medium">Recent Role</span>
                    <p className="text-sm font-semibold text-[var(--color-text-main)]">
                      Data Analytics Intern
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      Zyphotek Technology Solutions (May–June 2026)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[var(--color-primary-light)] text-[var(--color-primary)] mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-[var(--color-text-subtle)] font-medium">Target Opportunities</span>
                    <p className="text-sm font-semibold text-[var(--color-text-main)]">
                      Data Analyst / BI Analyst / Junior Data Science
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      Full-time roles, internships (On-site / Hybrid / Remote)
                    </p>
                  </div>
                </div>
              </div>

              {/* Core Strength Pills */}
              <div className="pt-4 border-t border-[var(--color-border)]">
                <span className="text-xs font-semibold text-[var(--color-text-subtle)] block mb-2 uppercase tracking-wider">
                  Core Toolset
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {['SQL (CTEs/Joins)', 'Python (Pandas)', 'Power BI (DAX)', 'Excel (Pivot)', 'Machine Learning', 'Data Cleaning', 'EDA'].map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded-md bg-[var(--color-bg)] border border-[var(--color-border)] text-[11px] font-semibold text-[var(--color-primary)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
