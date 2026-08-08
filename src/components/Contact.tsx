import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, Linkedin, Github, Code, Send, Copy, Check, FileText, MapPin, Sparkles } from 'lucide-react';

interface ContactProps {
  onOpenResumeModal: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResumeModal }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Trigger mailto link with encoded message
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  return (
    <section className="py-20 bg-[var(--color-surface)] border-t border-[var(--color-border)]" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--color-primary-light)] flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5" />
            Get In Touch
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[var(--color-text-main)] tracking-tight">
            Let's Discuss Data Opportunities
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--color-text-muted)]">
            Open for Data Analyst roles, internships, or data engineering conversations.
          </p>
          <div className="mt-3 w-16 h-1 bg-[var(--color-primary)] rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-6xl mx-auto">
          {/* Left Column: Direct Contact Info & Social Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)] shadow-2xs space-y-6">
              <h3 className="text-xl font-bold text-[var(--color-text-main)]">
                Direct Contact Points
              </h3>

              {/* Email Copy Card */}
              <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2.5 rounded-lg bg-[var(--color-primary-light)] text-[var(--color-primary)] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <span className="text-[11px] text-[var(--color-text-subtle)] font-medium block">
                      Email Address
                    </span>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-xs sm:text-sm font-semibold text-[var(--color-text-main)] hover:text-[var(--color-primary)] truncate block"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  id="copy-email-btn"
                  className="p-2 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-primary)] bg-[var(--color-bg)] text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors shrink-0"
                  title="Copy Email to Clipboard"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-[var(--color-primary-light)] text-[var(--color-primary)] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] text-[var(--color-text-subtle)] font-medium block">
                    Base Location
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[var(--color-text-main)]">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>

              {/* Social Channels List */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold text-[var(--color-text-subtle)] uppercase tracking-wider block">
                  Professional Profiles:
                </span>

                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    id="contact-linkedin-card"
                    className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[#0A66C2] text-center space-y-1 transition-all group"
                  >
                    <Linkedin className="w-5 h-5 mx-auto text-[var(--color-text-muted)] group-hover:text-[#0A66C2]" />
                    <span className="text-[11px] font-bold text-[var(--color-text-main)] block">LinkedIn</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    id="contact-github-card"
                    className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-text-main)] text-center space-y-1 transition-all group"
                  >
                    <Github className="w-5 h-5 mx-auto text-[var(--color-text-muted)] group-hover:text-[var(--color-text-main)]" />
                    <span className="text-[11px] font-bold text-[var(--color-text-main)] block">GitHub</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.leetcode}
                    target="_blank"
                    rel="noreferrer"
                    id="contact-leetcode-card"
                    className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-amber-500 text-center space-y-1 transition-all group"
                  >
                    <Code className="w-5 h-5 mx-auto text-[var(--color-text-muted)] group-hover:text-amber-500" />
                    <span className="text-[11px] font-bold text-[var(--color-text-main)] block">LeetCode</span>
                  </a>
                </div>
              </div>

              {/* Download Resume Callout */}
              <div className="pt-4 border-t border-[var(--color-border)]">
                <button
                  onClick={onOpenResumeModal}
                  id="contact-download-resume-btn"
                  className="w-full py-3 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  <span>Download / View Official Resume (PDF)</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)] shadow-2xs space-y-6">
              <h3 className="text-xl font-bold text-[var(--color-text-main)]">
                Send a Message
              </h3>

              {submitted ? (
                <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-center space-y-3">
                  <Check className="w-8 h-8 mx-auto text-emerald-500" />
                  <h4 className="font-bold text-base">Message Initialized!</h4>
                  <p className="text-xs leading-relaxed">
                    Your email client should open with your pre-filled inquiry. You can also reach out directly to <strong className="font-semibold">{PERSONAL_INFO.email}</strong>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" id="contact-form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[var(--color-text-subtle)] uppercase">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g., Sarah Jenkins"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-text-main)] focus:outline-none focus:border-[var(--color-primary)]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[var(--color-text-subtle)] uppercase">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g., sarah@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-text-main)] focus:outline-none focus:border-[var(--color-primary)]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[var(--color-text-subtle)] uppercase">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g., Data Analyst Position Inquiry"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-text-main)] focus:outline-none focus:border-[var(--color-primary)]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[var(--color-text-subtle)] uppercase">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details about the role, project, or collaboration..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-text-main)] focus:outline-none focus:border-[var(--color-primary)] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    id="submit-contact-form"
                    className="w-full py-3 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold shadow-md transition-all flex items-center justify-center gap-2 active:scale-98"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message to Pavani</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
