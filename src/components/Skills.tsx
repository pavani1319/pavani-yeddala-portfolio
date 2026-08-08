import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Code2, Database, BarChart3, LineChart, BrainCircuit } from 'lucide-react';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5" />;
      case 'Database':
        return <Database className="w-5 h-5" />;
      case 'BarChart3':
        return <BarChart3 className="w-5 h-5" />;
      case 'LineChart':
        return <LineChart className="w-5 h-5" />;
      case 'BrainCircuit':
        return <BrainCircuit className="w-5 h-5" />;
      default:
        return <Code2 className="w-5 h-5" />;
    }
  };

  return (
    <section className="py-20 bg-[var(--color-surface)] border-t border-[var(--color-border)]" id="skills">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--color-primary-light)]">
            Technical Stack & Expertise
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[var(--color-text-main)] tracking-tight">
            Categorized Skill Matrix
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--color-text-muted)]">
            Every tool is backed by hands-on project deliverables across SQL, Python, Power BI, and Excel.
          </p>
          <div className="mt-3 w-16 h-1 bg-[var(--color-primary)] rounded-full" />
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10" id="skill-category-tabs">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <button
              key={cat.title}
              onClick={() => setActiveCategory(idx)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-2xs ${
                activeCategory === idx
                  ? 'bg-[var(--color-primary)] text-white shadow-md'
                  : 'bg-[var(--color-bg)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] border border-[var(--color-border)]'
              }`}
            >
              {getIcon(cat.iconName)}
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Active Category Display Card */}
        <div className="max-w-4xl mx-auto">
          <div className="p-6 sm:p-8 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)] shadow-2xs">
            <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[var(--color-border)]">
              <div className="p-2.5 rounded-xl bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                {getIcon(SKILL_CATEGORIES[activeCategory].iconName)}
              </div>
              <div>
                <h3 className="text-lg font-bold text-[var(--color-text-main)]">
                  {SKILL_CATEGORIES[activeCategory].title}
                </h3>
                <p className="text-xs text-[var(--color-text-subtle)]">
                  {SKILL_CATEGORIES[activeCategory].description}
                </p>
              </div>
            </div>

            {/* Skills Progress List */}
            <div className="space-y-5">
              {SKILL_CATEGORIES[activeCategory].skills.map((skill) => (
                <div key={skill.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[var(--color-text-main)] flex items-center gap-2">
                      {skill.name}
                      {skill.tag && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-[var(--color-primary-light)] text-[var(--color-primary)] font-mono">
                          {skill.tag}
                        </span>
                      )}
                    </span>
                    <span className="text-[var(--color-primary)] font-mono">{skill.level}%</span>
                  </div>

                  {/* Progress Bar Container */}
                  <div className="w-full h-2 rounded-full bg-[var(--color-border)] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] rounded-full transition-all duration-700 ease-out"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
