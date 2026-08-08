import React, { useEffect, useState } from 'react';
import { GITHUB_STATS, PERSONAL_INFO } from '../data/portfolioData';
import { Github, Code, ExternalLink, GitBranch, Star, Activity, RefreshCw } from 'lucide-react';

export const GithubStats: React.FC = () => {
  const [liveStats, setLiveStats] = useState({
    publicRepos: GITHUB_STATS.publicRepos,
    totalStars: GITHUB_STATS.totalStars,
    avatarUrl: PERSONAL_INFO.avatarUrl,
    loaded: false,
  });

  useEffect(() => {
    fetch('/api/github-stats')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setLiveStats({
            publicRepos: data.publicRepos,
            totalStars: data.totalStars,
            avatarUrl: data.avatarUrl || PERSONAL_INFO.avatarUrl,
            loaded: true,
          });
        }
      })
      .catch(() => {
        // Fallback to static data seamlessly
        setLiveStats((prev) => ({ ...prev, loaded: true }));
      });
  }, []);

  return (
    <section className="py-20 bg-[var(--color-surface)] border-t border-[var(--color-border)]" id="github-stats">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--color-primary-light)] flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" />
            Live Coding Profiles
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[var(--color-text-main)] tracking-tight">
            GitHub & LeetCode Activity
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--color-text-muted)]">
            Open-source repositories, statistical analysis scripts, and algorithmic problem-solving metrics.
          </p>
          <div className="mt-3 w-16 h-1 bg-[var(--color-primary)] rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* GitHub Live Card */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)] shadow-2xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[var(--color-border)]">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                  <Github className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[var(--color-text-main)]">
                    GitHub Activity Snapshot
                  </h3>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono text-[var(--color-primary)] hover:underline flex items-center gap-1"
                  >
                    @pavani1319
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <span className="text-[10px] font-mono uppercase px-2 py-1 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live API Connected
              </span>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
                <span className="text-2xl font-extrabold text-[var(--color-primary)] font-mono">
                  {liveStats.publicRepos}
                </span>
                <span className="block text-xs text-[var(--color-text-subtle)] font-medium mt-0.5">
                  Public Repos
                </span>
              </div>

              <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
                <span className="text-2xl font-extrabold text-[var(--color-primary)] font-mono">
                  {GITHUB_STATS.contributionsThisYear}+
                </span>
                <span className="block text-xs text-[var(--color-text-subtle)] font-medium mt-0.5">
                  Commits This Year
                </span>
              </div>

              <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
                <span className="text-2xl font-extrabold text-[var(--color-primary)] font-mono">
                  {liveStats.totalStars}
                </span>
                <span className="block text-xs text-[var(--color-text-subtle)] font-medium mt-0.5">
                  Stars Received
                </span>
              </div>
            </div>

            {/* Top Languages Stack Breakdown */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-[var(--color-text-subtle)] uppercase tracking-wider">
                Language & Tool Breakdown across Repositories:
              </h4>

              {/* Progress Bar Segment */}
              <div className="w-full h-3 rounded-full overflow-hidden flex bg-[var(--color-border)]">
                {GITHUB_STATS.topLanguages.map((lang) => (
                  <div
                    key={lang.name}
                    className="h-full"
                    style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                    title={`${lang.name}: ${lang.percentage}%`}
                  />
                ))}
              </div>

              {/* Legend Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                {GITHUB_STATS.topLanguages.map((lang) => (
                  <div key={lang.name} className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: lang.color }}
                    />
                    <span className="text-[var(--color-text-main)] font-semibold truncate">
                      {lang.name}
                    </span>
                    <span className="text-[var(--color-text-subtle)] font-mono">
                      {lang.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* LeetCode Live Widget Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)] shadow-2xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[var(--color-border)]">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Code className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[var(--color-text-main)]">
                    LeetCode Problem Solving
                  </h3>
                  <a
                    href={PERSONAL_INFO.leetcode}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
                  >
                    @{GITHUB_STATS.leetcode.username}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Total Solved Badge */}
            <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-center">
              <span className="text-3xl font-black text-[var(--color-text-main)] font-mono">
                {GITHUB_STATS.leetcode.solvedTotal}
              </span>
              <span className="block text-xs text-[var(--color-text-subtle)] font-medium mt-1">
                Data Structures & Algorithms Solved ({GITHUB_STATS.leetcode.ranking})
              </span>
            </div>

            {/* Difficulty Distribution Bars */}
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-emerald-600 dark:text-emerald-400">Easy Problems</span>
                  <span className="font-mono text-[var(--color-text-main)]">
                    {GITHUB_STATS.leetcode.easySolved}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--color-border)] overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '60%' }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-amber-600 dark:text-amber-400">Medium Problems</span>
                  <span className="font-mono text-[var(--color-text-main)]">
                    {GITHUB_STATS.leetcode.mediumSolved}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--color-border)] overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: '38%' }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-rose-600 dark:text-rose-400">Hard Problems</span>
                  <span className="font-mono text-[var(--color-text-main)]">
                    {GITHUB_STATS.leetcode.hardSolved}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--color-border)] overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: '12%' }} />
                </div>
              </div>
            </div>

            <a
              href={PERSONAL_INFO.leetcode}
              target="_blank"
              rel="noreferrer"
              id="view-leetcode-profile-btn"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs font-bold hover:bg-amber-500/20 transition-colors"
            >
              <span>View Full LeetCode Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
