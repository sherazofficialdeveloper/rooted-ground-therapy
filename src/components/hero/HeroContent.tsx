import React from 'react';
import { HERO_CONTENT } from '../../config/heroContent';
import { HeroCTA } from './HeroCTA';
import { Sparkles, HeartHandshake } from 'lucide-react';

interface HeroContentProps {
  scrollProgress: number;
  onBookSession: () => void;
  onExploreRoots: () => void;
}

export const HeroContent: React.FC<HeroContentProps> = ({
  scrollProgress,
  onBookSession,
  onExploreRoots,
}) => {
  const { eyebrow, headline, supportingLine, paragraph } = HERO_CONTENT;

  // Phase 1 (0-0.2): fully visible
  // Phase 2 (0.2-0.45): smoothly fades out & drifts upward to let roots and trunk take visual focus
  const contentOpacity =
    scrollProgress <= 0.15
      ? 1
      : Math.max(0, 1 - (scrollProgress - 0.15) / 0.25);

  const translateY = scrollProgress * -40; // Subtle upward drift on scroll

  return (
    <div
      className="relative z-20 max-w-xl lg:max-w-2xl flex flex-col justify-center space-y-6 transition-all duration-150"
      style={{
        opacity: contentOpacity,
        transform: `translate3d(0, ${translateY}px, 0)`,
        pointerEvents: contentOpacity < 0.1 ? 'none' : 'auto',
      }}
    >
      {/* Eyebrow badge */}
      <div>
        <div
          id="hero-eyebrow"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-800/50 text-emerald-400 text-xs font-mono font-semibold tracking-wider uppercase shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{eyebrow}</span>
          <span className="text-zinc-600 font-sans">•</span>
          <span className="text-zinc-400 font-sans font-normal lowercase">calm, safe & secure</span>
        </div>
      </div>

      {/* Main Headline */}
      <h1
        id="hero-headline"
        className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]"
      >
        {headline}
      </h1>

      {/* Supporting Line */}
      <p className="text-lg sm:text-xl font-serif italic text-emerald-200/90 leading-snug">
        &ldquo;{supportingLine}&rdquo;
      </p>

      {/* Supporting Paragraph */}
      <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-lg font-normal">
        {paragraph}
      </p>

      {/* Call to Action Controls */}
      <HeroCTA onBookSession={onBookSession} onExploreRoots={onExploreRoots} />
    </div>
  );
};
