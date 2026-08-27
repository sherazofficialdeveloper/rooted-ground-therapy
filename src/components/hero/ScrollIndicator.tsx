import React from 'react';
import { HERO_CONTENT } from '../../config/heroContent';
import { ChevronDown } from 'lucide-react';

interface ScrollIndicatorProps {
  scrollProgress: number;
  onScrollClick: () => void;
}

export const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({
  scrollProgress,
  onScrollClick,
}) => {
  const { scrollIndicator } = HERO_CONTENT;

  // Gently fade out as soon as the user scrolls past 5%
  const opacity = Math.max(0, 1 - scrollProgress * 15);
  const pointerEvents = opacity < 0.1 ? 'none' : 'auto';

  if (opacity <= 0) return null;

  return (
    <div
      className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 transition-opacity duration-300 pointer-events-none sm:pointer-events-auto cursor-pointer group"
      style={{ opacity, pointerEvents }}
      onClick={onScrollClick}
      role="button"
      tabIndex={opacity > 0.5 ? 0 : -1}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onScrollClick();
        }
      }}
      aria-label="Scroll down to explore root system"
    >
      <span className="text-[10px] tracking-[0.25em] font-mono uppercase text-zinc-400 group-hover:text-emerald-300 transition-colors font-medium select-none">
        {scrollIndicator.label}
      </span>
      <div className="w-7 h-7 rounded-full bg-black/40 border border-zinc-700/60 flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:border-emerald-500/60 transition-all shadow-md">
        <ChevronDown className="w-4 h-4 animate-bounce text-emerald-400" />
      </div>
    </div>
  );
};
