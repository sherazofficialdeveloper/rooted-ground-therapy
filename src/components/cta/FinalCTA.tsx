import React from 'react';
import { SITE_CONFIG } from '../../config/siteContent';
import { Calendar, ArrowRight, Trees } from 'lucide-react';
import soilRootsBg from '../../assets/images/soil_strata_roots_1787834003521.jpg';

interface FinalCTAProps {
  onOpenBooking: () => void;
  onExploreServices: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({
  onOpenBooking,
  onExploreServices,
}) => {
  return (
    <section
      id="final-cta"
      className="relative bg-[#080D0A] py-28 sm:py-36 overflow-hidden border-t border-white/[0.06]"
      aria-label="Final Invitation to Begin Counseling"
    >
      {/* Photorealistic Subterranean Soil & Macro Roots Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={soilRootsBg}
          alt="Deep organic soil strata with living roots"
          className="w-full h-full object-cover filter brightness-[0.22] contrast-[1.1] saturate-[0.85]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B08] via-[#070B08]/80 to-[#0A0A0A]/90" />
      </div>

      {/* Environmental Green Ambient Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#183D2B]/35 rounded-full blur-3xl pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 relative z-10 text-center space-y-8">
        {/* Subtle Icon Badge */}
        <div className="flex justify-center">
          <div className="w-12 h-12 rounded-2xl bg-[#183D2B]/80 border border-[#476B52]/60 flex items-center justify-center text-[#476B52] shadow-xl">
            <Trees className="w-6 h-6" />
          </div>
        </div>

        {/* Eyebrow */}
        <div>
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#183D2B]/60 border border-[#476B52]/50 text-[#476B52] text-xs font-mono font-bold tracking-[0.16em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#476B52]" />
            {SITE_CONFIG.finalCta.eyebrow}
          </span>
        </div>

        {/* Grand Headline */}
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold text-[#F4F1EA] max-w-3xl mx-auto leading-[1.1] tracking-tight">
          {SITE_CONFIG.finalCta.heading}
        </h2>

        {/* Supporting Narrative */}
        <p className="text-base sm:text-lg md:text-xl text-[#B8B8B0] font-sans max-w-2xl mx-auto leading-relaxed">
          {SITE_CONFIG.finalCta.supportingText}
        </p>

        {/* Action Buttons */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={onOpenBooking}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl bg-[#8F2D2D] hover:bg-[#a63434] text-[#F4F1EA] text-base font-semibold tracking-wider transition-all duration-200 shadow-2xl shadow-black/70 cursor-pointer"
          >
            <Calendar className="w-5 h-5" />
            <span>{SITE_CONFIG.finalCta.ctaButton}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onExploreServices}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#111713]/80 hover:bg-[#111713] border border-white/[0.12] text-[#F4F1EA] text-base font-medium tracking-wide transition-all"
          >
            <span>{SITE_CONFIG.finalCta.secondaryButton}</span>
          </button>
        </div>

        <div className="pt-4 text-xs font-mono tracking-wider uppercase text-[#B8B8B0]/60">
          All virtual sessions are confidential and HIPAA-compliant
        </div>
      </div>
    </section>
  );
};
