import React from 'react';
import { HERO_CONTENT } from '../../config/heroContent';
import { Calendar, ArrowRight, ShieldCheck } from 'lucide-react';

interface HeroCTAProps {
  onBookSession: () => void;
  onExploreRoots: () => void;
}

export const HeroCTA: React.FC<HeroCTAProps> = ({ onBookSession, onExploreRoots }) => {
  const { primaryCTA, secondaryCTA, trustBadges } = HERO_CONTENT;

  return (
    <div className="space-y-6 pt-2">
      {/* Primary & Secondary Action Buttons */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
        {/* Primary CTA Button */}
        <button
          id="hero-primary-cta"
          onClick={onBookSession}
          className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-red-700 via-red-600 to-red-800 hover:from-red-600 hover:to-red-700 shadow-xl shadow-red-950/80 border border-red-500/40 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070a08] active:scale-[0.98] hover:shadow-2xl hover:shadow-red-900/50"
          aria-label={primaryCTA.ariaLabel}
        >
          <Calendar className="w-4 h-4 text-red-200 group-hover:scale-110 transition-transform duration-200" />
          <span>{primaryCTA.label}</span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-200 group-hover:bg-white animate-pulse" />
        </button>

        {/* Secondary CTA Button */}
        <button
          id="hero-secondary-cta"
          onClick={onExploreRoots}
          className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-medium tracking-wide text-zinc-300 hover:text-white bg-[#0a120e]/80 hover:bg-[#112019] border border-emerald-900/70 hover:border-emerald-700/80 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070a08] active:scale-[0.98]"
          aria-label={secondaryCTA.ariaLabel}
        >
          <span>{secondaryCTA.label}</span>
          <ArrowRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform duration-200" />
        </button>
      </div>

      {/* Trust & Clinical Assurance Micro-Badges */}
      <div className="pt-3 border-t border-zinc-800/80 flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-zinc-400">
        {(trustBadges || []).map((badge) => (
          <div key={badge.id} className="flex items-center gap-1.5" title={badge.description}>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="text-zinc-300 font-medium">{badge.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
