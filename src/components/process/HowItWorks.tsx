import React from 'react';
import { SITE_CONFIG } from '../../config/siteContent';
import { SectionHeader } from '../common/SectionHeader';
import { Compass, CalendarCheck, Video, ArrowRight } from 'lucide-react';

interface HowItWorksProps {
  onOpenBooking: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onOpenBooking }) => {
  const getStepIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Compass className="w-5 h-5 text-[#476B52]" />;
      case 1:
        return <CalendarCheck className="w-5 h-5 text-[#476B52]" />;
      case 2:
        return <Video className="w-5 h-5 text-[#476B52]" />;
      default:
        return <Compass className="w-5 h-5 text-[#476B52]" />;
    }
  };

  return (
    <section
      id="how-it-works"
      className="relative bg-[#0A0A0A] py-24 sm:py-32 overflow-hidden"
      aria-label="How Therapy Works Process"
    >
      {/* Background Subtle Gradient */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#183D2B]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 relative z-10 space-y-16">
        {/* Section Header */}
        <SectionHeader
          eyebrow={SITE_CONFIG.howItWorks.eyebrow}
          heading={SITE_CONFIG.howItWorks.heading}
          supportingText="Starting therapy should feel clear and comforting. Here is our simple 3-step process to begin your journey."
          alignment="center"
        />

        {/* 3-Step Horizontal Timeline on Desktop / Vertical on Mobile */}
        <div className="relative">
          {/* Connecting Root Line (Desktop Only) */}
          <div
            className="hidden md:block absolute top-[52px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-[#183D2B]/20 via-[#476B52]/50 to-[#183D2B]/20 z-0"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {(SITE_CONFIG?.howItWorks?.steps || []).map((step, index) => (
              <div
                key={step.number}
                className="group relative rounded-2xl bg-[#111713] border border-white/[0.06] hover:border-[#476B52]/50 p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-lg"
              >
                <div className="space-y-6">
                  {/* Step Header: Step Marker & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#0A0A0A] border border-white/[0.08] group-hover:border-[#476B52]/60 flex items-center justify-center text-lg font-mono font-bold text-[#F4F1EA] shadow-inner transition-colors">
                      {step.number}
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#183D2B]/40 border border-[#476B52]/30 flex items-center justify-center group-hover:bg-[#183D2B] transition-colors">
                      {getStepIcon(index)}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-bold text-[#F4F1EA] group-hover:text-white transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#B8B8B0] font-sans leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Subdued Bottom Indicator */}
                <div className="pt-8">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#476B52]">
                    Step {step.number} of 03
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Centralized Action Banner */}
        <div className="text-center pt-6">
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#8F2D2D] hover:bg-[#a63434] text-[#F4F1EA] text-sm sm:text-base font-semibold tracking-wider transition-all duration-200 shadow-xl shadow-black/50 cursor-pointer"
          >
            <span>Begin Step 01 — Choose Your Pathway</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
