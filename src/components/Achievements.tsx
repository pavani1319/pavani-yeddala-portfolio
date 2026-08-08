import React from 'react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { Trophy, Sparkles, CheckCircle2, Zap, Clock, Users } from 'lucide-react';

export const Achievements: React.FC = () => {
  return (
    <section className="py-20 bg-[var(--color-surface)] border-t border-[var(--color-border)]" id="achievements">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--color-primary-light)] flex items-center gap-1.5">
            <Trophy className="w-3.5 h-3.5" />
            Competitive Excellence
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[var(--color-text-main)] tracking-tight">
            Hackathons & Achievements
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--color-text-muted)]">
            Demonstrated capability to build, analyze, and present high-impact solutions under strict time constraints.
          </p>
          <div className="mt-3 w-16 h-1 bg-[var(--color-primary)] rounded-full" />
        </div>

        {/* Featured Hackathon Spotlight Card */}
        <div className="max-w-4xl mx-auto">
          {ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.id}
              className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[var(--color-bg)] via-[var(--color-surface)] to-[var(--color-primary-light)]/40 border-2 border-[var(--color-primary)]/30 shadow-xl relative overflow-hidden group"
            >
              {/* Background Decorative Graphic */}
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none text-[var(--color-primary)]">
                <Trophy className="w-48 h-48" />
              </div>

              <div className="relative z-10 space-y-6">
                {/* Header Badge & Title */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-6">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-bold border border-amber-500/30">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      Hackathon Finalist Award
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text-main)] mt-2">
                      {ach.title}
                    </h3>
                    <p className="text-sm font-semibold text-[var(--color-primary)]">
                      {ach.event} · {ach.organizer} ({ach.date})
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[var(--color-primary)] text-white font-bold text-center shrink-0 shadow-md">
                    <span className="block text-2xl font-black font-mono">TOP 5%</span>
                    <span className="text-[10px] uppercase tracking-wider text-amber-200">Final Round</span>
                  </div>
                </div>

                {/* Main Body Description */}
                <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                  {ach.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold text-[var(--color-text-subtle)] uppercase tracking-wider">
                    Key Accomplishments in 24 Hours:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {ach.highlights.map((h, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-xs text-[var(--color-text-main)] font-medium flex items-start gap-2 shadow-2xs"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {ach.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)] text-xs font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
