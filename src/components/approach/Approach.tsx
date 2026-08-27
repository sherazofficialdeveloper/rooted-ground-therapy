import React from 'react';
import { SITE_CONFIG } from '../../config/siteContent';
import { SectionHeader } from '../common/SectionHeader';
import { Ear, Compass, GitMerge, Sprout, ArrowRight } from 'lucide-react';

interface ApproachProps {
  onOpenBooking: () => void;
}

export const Approach: React.FC<ApproachProps> = ({ onOpenBooking }) => {
  const getPillarIcon = (id: string) => {
    switch (id) {
      case 'listen':
        return <Ear className="w-5 h-5 text-[#476B52]" />;
      case 'understand':
        return <Compass className="w-5 h-5 text-[#476B52]" />;
      case 'connect':
        return <GitMerge className="w-5 h-5 text-[#476B52]" />;
      case 'grow':
        return <Sprout className="w-5 h-5 text-[#476B52]" />;
      default:
        return <Sprout className="w-5 h-5 text-[#476B52]" />;
    }
  };

  return (
    <section
      id="approach"
      className="relative bg-[#0A0A0A] py-24 sm:py-32 overflow-hidden"
      aria-label="Counseling Philosophy and Approach"
    >
      {/* Background Ambience & Soft Root Gradient */}
      <div
        className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-[#183D2B]/15 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 relative z-10 space-y-16">
        {/* Section Header */}
        <SectionHeader
          eyebrow={SITE_CONFIG.approach.eyebrow}
          heading={SITE_CONFIG.approach.heading}
          supportingText={SITE_CONFIG.approach.substatement}
          alignment="center"
        />

        {/* Core Philosophy Banner */}
        <div className="max-w-3xl mx-auto text-center p-8 rounded-2xl bg-gradient-to-r from-[#111713] via-[#183D2B]/30 to-[#111713] border border-[#476B52]/30 space-y-2 shadow-xl">
          <span className="font-mono text-xs text-[#476B52] uppercase tracking-[0.16em] font-semibold">
            The Fundamental Stance
          </span>
          <p className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#F4F1EA] font-semibold">
            "{SITE_CONFIG.approach.statement}"
          </p>
        </div>

        {/* 4 Pillars Grid (2x2 on tablet, 4-col on lg) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(SITE_CONFIG?.approach?.pillars || []).map((pillar, index) => (
            <div
              key={pillar.id}
              className="group relative rounded-2xl bg-[#111713] border border-white/[0.06] hover:border-[#476B52]/50 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#183D2B]/20"
            >
              <div className="space-y-4">
                {/* Header: Number & Icon */}
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.04]">
                  <span className="font-mono text-xs font-bold text-[#476B52]">
                    0{index + 1}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-[#0A0A0A] border border-white/[0.06] flex items-center justify-center group-hover:border-[#476B52]/40 transition-colors">
                    {getPillarIcon(pillar.id)}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl font-bold text-[#F4F1EA] group-hover:text-white transition-colors tracking-wide">
                    {pillar.title}
                  </h3>
                  <span className="text-xs font-mono text-[#476B52] block font-medium">
                    {pillar.subtitle}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#B8B8B0] font-sans leading-relaxed pt-1">
                  {pillar.description}
                </p>
              </div>

              {/* Bottom Subtle Root Line */}
              <div className="pt-6">
                <div className="w-full h-1 bg-[#0A0A0A] rounded-full overflow-hidden">
                  <div className="w-1/3 h-full bg-[#476B52]/40 group-hover:w-full transition-all duration-500 rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Integration */}
        <div className="text-center pt-4">
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#476B52] hover:text-[#F4F1EA] transition-colors group cursor-pointer"
          >
            <span>Ready to experience a grounded approach to therapy?</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
