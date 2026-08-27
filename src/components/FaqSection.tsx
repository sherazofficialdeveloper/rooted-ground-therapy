import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/therapyData';
import { HelpCircle, ChevronDown, ChevronUp, DollarSign, Calendar, ShieldCheck } from 'lucide-react';

interface FaqSectionProps {
  onOpenBooking: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenBooking }) => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section 
      id="faq-section"
      className="relative bg-[#090d0b] py-20 px-4 sm:px-6 lg:px-8 border-t border-zinc-900 text-zinc-100"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            Transparent Answers
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm text-zinc-400">
            Clear guidelines on insurance, investment, virtual room security, and what to expect.
          </p>
        </div>

        {/* Rates & Superbills Summary Card */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="p-4 rounded-xl bg-[#0e1612] border border-emerald-900/60 text-center">
            <div className="text-xs uppercase font-mono text-emerald-400 mb-1 font-semibold">Individual Session</div>
            <div className="text-2xl font-bold font-serif text-white">$175</div>
            <div className="text-[11px] text-zinc-400 mt-1">50 min • 1-on-1 virtual</div>
          </div>
          <div className="p-4 rounded-xl bg-[#170e10] border border-red-900/60 text-center">
            <div className="text-xs uppercase font-mono text-red-400 mb-1 font-semibold">Couples / Marriage</div>
            <div className="text-2xl font-bold font-serif text-white">$220</div>
            <div className="text-[11px] text-zinc-400 mt-1">60-75 min • Joint HD video</div>
          </div>
          <div className="p-4 rounded-xl bg-[#0e1612] border border-emerald-900/60 text-center">
            <div className="text-xs uppercase font-mono text-emerald-400 mb-1 font-semibold">Group Cohort</div>
            <div className="text-2xl font-bold font-serif text-white">$65</div>
            <div className="text-[11px] text-zinc-400 mt-1">90 min • Small group of 6-8</div>
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'bg-[#0f1713] border-emerald-700/60 shadow-lg'
                    : 'bg-[#0b100d] border-zinc-800/80 hover:border-zinc-700'
                }`}
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-zinc-100">
                    {item.question}
                  </span>
                  <div className="p-1 rounded-full text-zinc-400">
                    {isOpen ? <ChevronUp className="w-4 h-4 text-emerald-400" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-zinc-800/50">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-black/60 border border-zinc-800">
          <h3 className="text-base font-semibold text-white mb-1">
            Have a question specific to your situation?
          </h3>
          <p className="text-xs text-zinc-400 mb-4">
            Schedule a complimentary 15-minute consultation to discuss your specific needs.
          </p>
          <button
            onClick={onOpenBooking}
            className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-500 transition-all cursor-pointer shadow-lg shadow-red-950"
          >
            Open Booking Calendar
          </button>
        </div>
      </div>
    </section>
  );
};
