import React from 'react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { Certification } from '../types';
import { Award, ExternalLink, Eye, CheckCircle2, ShieldCheck, Bookmark } from 'lucide-react';

interface CertificationsProps {
  onSelectCert: (cert: Certification) => void;
}

export const Certifications: React.FC<CertificationsProps> = ({ onSelectCert }) => {
  return (
    <section className="py-20 bg-[var(--color-bg)] border-t border-[var(--color-border)]" id="certifications">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--color-primary-light)] flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" />
            Verified Credentials
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[var(--color-text-main)] tracking-tight">
            Certifications & Training
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--color-text-muted)]">
            Industry-recognized credentials across cloud computing, SAP data systems, AWS Generative AI, and BI analytics.
          </p>
          <div className="mt-3 w-16 h-1 bg-[var(--color-primary)] rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="flex flex-col justify-between p-6 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-all duration-300 shadow-2xs hover:shadow-md group"
            >
              <div className="space-y-4">
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-[var(--color-text-subtle)] font-mono">
                    {cert.date}
                  </span>
                </div>

                {/* Title & Issuer */}
                <div>
                  <h3 className="text-base font-bold text-[var(--color-text-main)] group-hover:text-[var(--color-primary)] transition-colors leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-[var(--color-primary)] mt-1">
                    {cert.issuer}
                  </p>
                </div>

                {/* Fine Print Note */}
                {cert.note && (
                  <p className="text-xs text-[var(--color-text-muted)] bg-[var(--color-bg)] p-3 rounded-lg border border-[var(--color-border)] leading-relaxed">
                    {cert.note}
                  </p>
                )}
              </div>

              {/* Card Footer CTAs */}
              <div className="pt-4 mt-4 border-t border-[var(--color-border)] flex items-center justify-between gap-2">
                <button
                  onClick={() => onSelectCert(cert)}
                  id={`view-cert-doc-${cert.id}`}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-primary)] hover:underline"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Document</span>
                </button>

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    id={`verify-cert-${cert.id}`}
                    className="p-1.5 rounded-lg border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-colors"
                    title="Verify Credential Link"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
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
