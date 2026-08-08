import React from 'react';
import { ProjectCaseStudy } from '../types';
import { X, Github, Download, FileText, ArrowUpRight, CheckCircle2, AlertCircle, Lightbulb, Code2, BarChart2 } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

interface ModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onOpenCertificateModal?: (certId: string) => void;
}

export const ProjectCaseStudyModal: React.FC<ModalProps> = ({
  project,
  onClose,
  onOpenCertificateModal,
}) => {
  if (!project) return null;

  // Chart Data Generators based on Project Type
  const renderInteractiveChart = () => {
    switch (project.chartType) {
      case 'churn': {
        const churnData = [
          { factor: 'Month-to-Month', churnRate: 42, color: '#824453' },
          { factor: 'One Year Contract', churnRate: 11, color: '#A2586B' },
          { factor: 'Two Year Contract', churnRate: 3, color: '#E8C5C8' },
          { factor: 'No Tech Support', churnRate: 31, color: '#824453' },
          { factor: 'Electronic Check', churnRate: 33, color: '#C88A58' },
        ];
        return (
          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={churnData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="factor" tick={{ fontSize: 11, fill: '#6B5B60' }} />
                <YAxis tick={{ fontSize: 11, fill: '#6B5B60' }} unit="%" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#20171A', borderColor: '#3A2B30', color: '#FFF', borderRadius: '8px', fontSize: '12px' }}
                  formatter={(val: any) => [`${val}% Churn Rate`, 'Impact']}
                />
                <Bar dataKey="churnRate" radius={[6, 6, 0, 0]}>
                  {churnData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      }
      case 'sales': {
        const salesData = [
          { month: 'Jan', revenue: 42000, target: 40000 },
          { month: 'Feb', revenue: 48000, target: 42000 },
          { month: 'Mar', revenue: 55000, target: 45000 },
          { month: 'Apr', revenue: 51000, target: 48000 },
          { month: 'May', revenue: 64000, target: 50000 },
          { month: 'Jun', revenue: 72000, target: 55000 },
        ];
        return (
          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6B5B60' }} />
                <YAxis tick={{ fontSize: 11, fill: '#6B5B60' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#20171A', borderColor: '#3A2B30', color: '#FFF', borderRadius: '8px', fontSize: '12px' }}
                  formatter={(val: any) => [`$${val.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#824453" fill="#E8C5C8" fillOpacity={0.6} />
                <Area type="monotone" dataKey="target" stroke="#C88A58" fill="transparent" strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        );
      }
      case 'tata': {
        const tataData = [
          { segment: 'Top 10% VIPs', share: 68 },
          { segment: 'Mid Tier Regulars', share: 22 },
          { segment: 'Occasional Buyers', share: 10 },
        ];
        const COLORS = ['#824453', '#A2586B', '#E8C5C8'];
        return (
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tataData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="share"
                  label={({ segment, share }) => `${segment}: ${share}%`}
                >
                  {tataData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#20171A', color: '#FFF', borderRadius: '8px', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        );
      }
      case 'netflix': {
        const netflixData = [
          { year: '2016', movies: 250, tvShows: 110 },
          { year: '2017', movies: 830, tvShows: 260 },
          { year: '2018', movies: 1250, tvShows: 430 },
          { year: '2019', movies: 1420, tvShows: 590 },
          { year: '2020', movies: 1280, tvShows: 600 },
          { year: '2021', movies: 990, tvShows: 500 },
        ];
        return (
          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={netflixData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#6B5B60' }} />
                <YAxis tick={{ fontSize: 11, fill: '#6B5B60' }} />
                <Tooltip contentStyle={{ backgroundColor: '#20171A', color: '#FFF', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="movies" fill="#824453" name="Movies" radius={[4, 4, 0, 0]} />
                <Bar dataKey="tvShows" fill="#E8C5C8" name="TV Shows" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      }
      case 'placement': {
        const placementData = [
          { dept: 'CSE', placed: 88, supportDemand: 12 },
          { dept: 'IT', placed: 84, supportDemand: 16 },
          { dept: 'ECE', placed: 76, supportDemand: 24 },
          { dept: 'Mech', placed: 68, supportDemand: 32 },
        ];
        return (
          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={placementData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="dept" tick={{ fontSize: 11, fill: '#6B5B60' }} />
                <YAxis tick={{ fontSize: 11, fill: '#6B5B60' }} unit="%" />
                <Tooltip contentStyle={{ backgroundColor: '#20171A', color: '#FFF', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="placed" fill="#824453" name="Placed %" radius={[4, 4, 0, 0]} />
                <Bar dataKey="supportDemand" fill="#C88A58" name="Support Demand %" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      }
      default:
        return null;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200"
      id="project-case-study-modal"
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-2xl overflow-y-auto my-8">
        {/* Modal Sticky Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider bg-[var(--color-primary-light)] text-[var(--color-primary)]">
              {project.category}
            </span>
            <span className="text-xs text-[var(--color-text-subtle)] font-mono">
              {project.deliverableType}
            </span>
          </div>

          <button
            onClick={onClose}
            id="close-case-study-modal"
            className="p-1.5 rounded-lg border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-[var(--color-bg)] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Main Title & Key Metric Banner */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[var(--color-border)]">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-main)]">
                {project.title}
              </h2>
              <p className="mt-2 text-sm text-[var(--color-text-muted)] leading-relaxed">
                {project.shortDescription}
              </p>
            </div>

            {/* Metric Callout Card */}
            <div className="p-4 rounded-xl bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 shrink-0 min-w-[200px] text-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-[var(--color-primary)] font-mono">
                {project.keyImpactMetric}
              </span>
              <span className="block text-[11px] font-bold text-[var(--color-text-main)] mt-1">
                {project.keyImpactLabel}
              </span>
            </div>
          </div>

          {/* Tech Stack Badges */}
          <div>
            <h4 className="text-xs font-bold text-[var(--color-text-subtle)] uppercase tracking-wider mb-2">
              Technology Stack Used:
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-xs font-semibold text-[var(--color-text-main)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Problem vs Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] space-y-2">
              <h4 className="text-sm font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                The Business Problem
              </h4>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] space-y-2">
              <h4 className="text-sm font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Analytical Approach & Solution
              </h4>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Interactive Chart Preview */}
          <div className="p-5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)]">
            <h4 className="text-sm font-bold text-[var(--color-text-main)] flex items-center gap-2 mb-2">
              <BarChart2 className="w-4 h-4 text-[var(--color-primary)]" />
              Interactive Data Insights Preview
            </h4>
            {renderInteractiveChart()}
          </div>

          {/* Key Features List */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[var(--color-text-subtle)] uppercase tracking-wider">
              Core Deliverables & Features:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.keyFeatures.map((feat, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-xs text-[var(--color-text-muted)] flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture / Pipeline Code Snippet */}
          {project.architectureSnippet && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[var(--color-text-subtle)] uppercase tracking-wider flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-[var(--color-primary)]" />
                Code Pipeline / DAX Calculation:
              </h4>
              <div className="p-4 rounded-xl bg-zinc-900 text-zinc-200 text-xs font-mono overflow-x-auto max-h-52">
                <pre>{project.architectureSnippet}</pre>
              </div>
            </div>
          )}

          {/* Challenges & What I Learned */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[var(--color-text-subtle)] uppercase tracking-wider flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-500" />
                Technical Challenges Overcome:
              </h4>
              <ul className="space-y-1.5 text-xs text-[var(--color-text-muted)] list-disc pl-4">
                {project.challenges.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[var(--color-text-subtle)] uppercase tracking-wider flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-[var(--color-primary)]" />
                Key Learnings & Business Takeaway:
              </h4>
              <ul className="space-y-1.5 text-xs text-[var(--color-text-muted)] list-disc pl-4">
                {project.whatILearned.map((l, idx) => (
                  <li key={idx}>{l}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action CTAs (Strictly NO Live Demo links!) */}
          <div className="pt-6 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-4">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                id="modal-view-code-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold shadow-xs transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View Source Code on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <a
                href="#contact"
                onClick={onClose}
                id="modal-download-report-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold shadow-xs transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Request Full Internship Report</span>
              </a>
            )}

            {project.relatedCertificateId && onOpenCertificateModal && (
              <button
                onClick={() => {
                  onClose();
                  onOpenCertificateModal(project.relatedCertificateId!);
                }}
                id="modal-view-related-cert-btn"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-main)] hover:border-[var(--color-primary)] text-xs font-semibold transition-colors"
              >
                <FileText className="w-4 h-4 text-[var(--color-primary)]" />
                <span>View Related Tata Certification</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
