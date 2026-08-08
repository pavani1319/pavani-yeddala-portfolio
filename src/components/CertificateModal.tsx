import React from 'react';
import { Certification } from '../types';
import { X, ExternalLink, Award, CheckCircle2, ShieldCheck, Download, Calendar, Building } from 'lucide-react';

interface CertModalProps {
  cert: Certification | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertModalProps> = ({ cert, onClose }) => {
  if (!cert) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200"
      id="certificate-viewer-modal"
    >
      <div className="relative w-full max-w-2xl bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Modal Sticky Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[var(--color-primary)]" />
            <span className="text-sm font-bold text-[var(--color-text-main)]">
              Verified Credential Document
            </span>
          </div>

          <button
            onClick={onClose}
            id="close-cert-modal-btn"
            className="p-1.5 rounded-lg border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body / Simulated Certificate Paper */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Certificate Frame Display */}
          <div className="p-8 rounded-xl border-4 border-double border-[var(--color-border)] bg-[#FAF6F5] dark:bg-[#1A1215] text-center space-y-4 shadow-inner relative overflow-hidden">
            <div className="w-16 h-16 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)] flex items-center justify-center mx-auto mb-2 border border-[var(--color-border)]">
              <Award className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary)]">
                Certificate of Completion / Achievement
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-text-main)] mt-1">
                {cert.title}
              </h3>
              <p className="text-sm font-semibold text-[var(--color-text-muted)] mt-1 flex items-center justify-center gap-1.5">
                <Building className="w-4 h-4 text-[var(--color-primary)]" />
                Issued by {cert.issuer}
              </p>
            </div>

            <div className="pt-2 border-t border-[var(--color-border)] max-w-md mx-auto">
              <p className="text-xs text-[var(--color-text-muted)] italic">
                "This certifies that Pavani Yeddala has successfully met all curriculum requirements and demonstrated proficient mastery in data analytics methodologies."
              </p>
            </div>

            {cert.note && (
              <p className="text-xs font-medium text-[var(--color-primary)] bg-[var(--color-surface)] p-2.5 rounded-lg border border-[var(--color-border)] max-w-md mx-auto">
                {cert.note}
              </p>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-[var(--color-border)] text-xs text-[var(--color-text-subtle)]">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                Issue Date: {cert.date}
              </span>
              <span className="flex items-center gap-1 font-mono text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Status: Verified Complete
              </span>
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {cert.verifyUrl ? (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noreferrer"
                id="cert-verify-external-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold shadow-xs transition-colors"
              >
                <span>Verify Credential on {cert.issuer}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <div className="text-xs text-[var(--color-text-subtle)] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Verified Official Completion Record</span>
              </div>
            )}

            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-[var(--color-border)] text-[var(--color-text-main)] text-xs font-semibold hover:bg-[var(--color-bg)] transition-colors"
            >
              Close Window
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
