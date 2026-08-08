import React from 'react';
import { PERSONAL_INFO, PROJECTS, WORK_EXPERIENCES, EDUCATION, SKILL_CATEGORIES } from '../data/portfolioData';
import { X, Download, Printer, FileText, CheckCircle2, Mail, Linkedin, Github, MapPin } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    // Generate text/data resume download
    const resumeText = `
PAVANI YEDDALA
Data Analyst | Chennai, Tamil Nadu, India
Email: ${PERSONAL_INFO.email} | LinkedIn: ${PERSONAL_INFO.linkedin} | GitHub: ${PERSONAL_INFO.github}

PROFESSIONAL SUMMARY
${PERSONAL_INFO.bio}

CORE SKILLS
- Programming & Analysis: Python (Pandas, NumPy, Matplotlib, Scikit-learn)
- Databases & Querying: SQL (Joins, Subqueries, Aggregations, CTEs, Window Functions)
- BI & Visualization: Power BI (DAX, Data Modeling), Excel (Pivot Tables, Lookups)
- Core Methodologies: Exploratory Data Analysis (EDA), Data Scrubbing, Machine Learning Classification

WORK EXPERIENCE
${WORK_EXPERIENCES.map(
  (exp) => `
${exp.role} - ${exp.company} (${exp.platform}) | ${exp.period}
Location: ${exp.location}
Responsibilities:
${exp.responsibilities.map((r) => `- ${r}`).join('\n')}
`
).join('\n')}

FEATURED PROJECTS
${PROJECTS.map(
  (p) => `
* ${p.title} (${p.category}) - ${p.keyImpactMetric} ${p.keyImpactLabel}
  Tech: ${p.techStack.join(', ')}
  Problem: ${p.problem}
  Solution: ${p.solution}
`
).join('\n')}

EDUCATION
${EDUCATION.map(
  (edu) => `
* ${edu.degree} - ${edu.institution} (${edu.period})
  Evaluation: ${edu.grade} (${edu.gradeLabel})
`
).join('\n')}
    `;

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = PERSONAL_INFO.resumeFileName.replace('.pdf', '.txt');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200"
      id="resume-modal-overlay"
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-2xl overflow-y-auto my-6">
        {/* Modal Sticky Control Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[var(--color-primary)]" />
            <span className="text-sm font-bold text-[var(--color-text-main)]">
              Official Resume Viewer
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadPdf}
              id="resume-download-btn-modal"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[var(--color-primary)] text-white text-xs font-semibold shadow-2xs hover:bg-[var(--color-primary-hover)] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Text Resume</span>
            </button>

            <button
              onClick={onClose}
              id="close-resume-modal-btn"
              className="p-1.5 rounded-lg border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Document Paper View */}
        <div className="p-8 sm:p-12 space-y-8 bg-white text-stone-900 font-sans shadow-inner">
          {/* Document Header */}
          <div className="border-b-2 border-stone-800 pb-6 text-center space-y-2">
            <h1 className="text-3xl font-extrabold text-stone-900 tracking-tight">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-sm font-bold text-stone-700 tracking-wider uppercase">
              {PERSONAL_INFO.title} · Tagline: "{PERSONAL_INFO.tagline}"
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-stone-600 font-medium pt-1">
              <span>{PERSONAL_INFO.location}</span>
              <span>•</span>
              <span>{PERSONAL_INFO.email}</span>
              <span>•</span>
              <span>LinkedIn: linkedin.com/in/pavaniyeddala</span>
              <span>•</span>
              <span>GitHub: github.com/pavani1319</span>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-stone-800 uppercase tracking-widest border-b border-stone-300 pb-1">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>
          </div>

          {/* Core Technical Stack */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-stone-800 uppercase tracking-widest border-b border-stone-300 pb-1">
              Technical Skill Matrix
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-700">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.title}>
                  <strong className="font-semibold text-stone-900">{cat.title}:</strong>{' '}
                  {cat.skills.map((s) => s.name).join(', ')}
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold text-stone-800 uppercase tracking-widest border-b border-stone-300 pb-1">
              Work Experience
            </h2>
            {WORK_EXPERIENCES.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-stone-900">
                  <span>{exp.role} — {exp.company} ({exp.platform})</span>
                  <span>{exp.period}</span>
                </div>
                <ul className="list-disc pl-4 text-xs text-stone-700 space-y-0.5">
                  {exp.responsibilities.map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Featured Projects */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold text-stone-800 uppercase tracking-widest border-b border-stone-300 pb-1">
              Featured Case Studies
            </h2>
            {PROJECTS.map((p) => (
              <div key={p.id} className="space-y-0.5 text-xs">
                <div className="flex items-center justify-between font-bold text-stone-900">
                  <span>{p.title} ({p.category})</span>
                  <span className="font-mono">{p.keyImpactMetric} Impact</span>
                </div>
                <p className="text-stone-700">{p.shortDescription}</p>
                <p className="text-stone-500 italic">Tech: {p.techStack.join(', ')}</p>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-stone-800 uppercase tracking-widest border-b border-stone-300 pb-1">
              Education
            </h2>
            {EDUCATION.map((edu) => (
              <div key={edu.id} className="flex items-center justify-between text-xs text-stone-800">
                <div>
                  <span className="font-bold">{edu.degree}</span> — {edu.institution}
                </div>
                <div className="font-mono font-semibold">
                  {edu.grade} ({edu.gradeLabel})
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
