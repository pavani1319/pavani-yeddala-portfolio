import React from 'react';
import { MessageSquare, Send, HeartHandshake } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-[var(--color-bg)] border-t border-[var(--color-border)]" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--color-primary-light)] flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5" />
            Recommendations
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[var(--color-text-main)] tracking-tight">
            Peer & Mentor Feedback
          </h2>
          <div className="mt-3 w-16 h-1 bg-[var(--color-primary)] rounded-full" />
        </div>

        {/* Empty State Banner (No Fake Testimonials!) */}
        <div className="max-w-3xl mx-auto p-8 sm:p-12 rounded-3xl bg-[var(--color-surface)] border-2 border-dashed border-[var(--color-border)] text-center space-y-5 shadow-2xs">
          <div className="w-16 h-16 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)] flex items-center justify-center mx-auto">
            <HeartHandshake className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-[var(--color-text-main)]">
              Testimonials & Recommendations Coming Soon
            </h3>
            <p className="text-sm text-[var(--color-text-muted)] max-w-xl mx-auto leading-relaxed">
              Have we collaborated on a data analytics project, hackathon, or internship? I would appreciate your feedback on LinkedIn!
            </p>
          </div>

          <a
            href="#contact"
            id="leave-recommendation-btn"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold shadow-xs transition-all active:scale-98"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Connect & Leave a Recommendation</span>
          </a>
        </div>
      </div>
    </section>
  );
};
