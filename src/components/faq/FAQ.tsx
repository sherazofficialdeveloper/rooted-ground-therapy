import React, { useState } from 'react';
import { SITE_CONFIG } from '../../config/siteContent';
import { SectionHeader } from '../common/SectionHeader';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';

interface FAQProps {
  onOpenBooking: () => void;
}

export const FAQ: React.FC<FAQProps> = ({ onOpenBooking }) => {
  // First item open by default for immediate clarity
  const [openId, setOpenId] = useState<string | null>(SITE_CONFIG.faq.items[0]?.id || null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative bg-[#0A0A0A] py-24 sm:py-32 overflow-hidden"
      aria-label="Frequently Asked Questions"
    >
      {/* Background Ambience */}
      <div
        className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-[#183D2B]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 relative z-10 space-y-16">
        {/* Section Header */}
        <SectionHeader
          eyebrow={SITE_CONFIG.faq.eyebrow}
          heading={SITE_CONFIG.faq.heading}
          supportingText={SITE_CONFIG.faq.supportingText}
          alignment="center"
        />

        {/* Accordion Container */}
        <div className="max-w-3xl mx-auto space-y-4">
          {(SITE_CONFIG?.faq?.items || []).map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#111713] border-[#476B52]/60 shadow-lg shadow-[#183D2B]/20'
                    : 'bg-[#111713]/60 border-white/[0.06] hover:border-white/[0.12]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#476B52]"
                >
                  <span className="font-serif text-lg sm:text-xl font-semibold text-[#F4F1EA] tracking-wide">
                    {item.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-xl bg-[#0A0A0A] border border-white/[0.08] flex items-center justify-center text-[#476B52] transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 bg-[#183D2B] text-[#F4F1EA]' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 sm:px-7 sm:pb-7 text-sm sm:text-base text-[#B8B8B0] font-sans leading-relaxed border-t border-white/[0.04] pt-4 animate-in fade-in duration-200">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Additional Questions Help Box */}
        <div className="max-w-2xl mx-auto p-6 rounded-2xl bg-[#111713] border border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#183D2B]/40 border border-[#476B52]/30 flex items-center justify-center text-[#476B52]">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="font-serif text-base font-bold text-[#F4F1EA]">
                Have a question not listed here?
              </div>
              <div className="text-xs text-[#B8B8B0]">
                We are happy to provide answers prior to scheduling.
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#476B52] hover:text-[#F4F1EA] transition-colors py-2 px-3 rounded-lg bg-[#0A0A0A] border border-white/[0.06]"
          >
            <span>Reach Out</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
