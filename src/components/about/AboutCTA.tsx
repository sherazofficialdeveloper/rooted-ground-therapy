import React from 'react';
import { ABOUT_CONTENT } from '../../config/aboutContent';
import { ArrowDown, ArrowRight } from 'lucide-react';

interface AboutCTAProps {
  onExploreServices?: () => void;
  isVisible: boolean;
  prefersReducedMotion?: boolean;
}

export const AboutCTA: React.FC<AboutCTAProps> = ({
  onExploreServices,
  isVisible,
  prefersReducedMotion = false,
}) => {
  const { cta } = ABOUT_CONTENT;

  const handleClick = (e: React.MouseEvent) => {
    if (onExploreServices) {
      e.preventDefault();
      onExploreServices();
      return;
    }
    // If target element exists in DOM, smooth scroll to it
    if (cta.targetHref.startsWith('#')) {
      const targetId = cta.targetHref.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div
      className={`pt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 transition-all duration-700 delay-500 ${
        isVisible || prefersReducedMotion
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-6'
      }`}
    >
      <a
        href={cta.targetHref}
        onClick={handleClick}
        id="about-explore-cta"
        className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-[#0f1d16] hover:bg-[#162a20] border border-emerald-800/60 hover:border-emerald-600 shadow-lg shadow-emerald-950/40 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070a08] active:scale-[0.98]"
        aria-label={cta.ariaLabel}
      >
        <span>{cta.label}</span>
        <ArrowRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform duration-200" />
      </a>

      <div className="flex items-center gap-2 text-xs text-zinc-400">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        <span>Continuing the root path into therapy modalities</span>
      </div>
    </div>
  );
};
