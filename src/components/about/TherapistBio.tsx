import React from 'react';
import { ABOUT_CONTENT } from '../../config/aboutContent';
import { Credentials } from './Credentials';
import { CounselingApproach } from './CounselingApproach';
import { AboutCTA } from './AboutCTA';
import { Sparkles, Heart } from 'lucide-react';

interface TherapistBioProps {
  isVisible: boolean;
  prefersReducedMotion?: boolean;
  onExploreServices?: () => void;
}

export const TherapistBio: React.FC<TherapistBioProps> = ({
  isVisible,
  prefersReducedMotion = false,
  onExploreServices,
}) => {
  const { eyebrow, heading, subheading, therapist } = ABOUT_CONTENT;

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Eyebrow Label */}
      <div
        className={`transition-all duration-700 ${
          isVisible || prefersReducedMotion
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/70 border border-emerald-800/50 text-emerald-400 text-xs font-mono font-semibold tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{eyebrow}</span>
        </div>
      </div>

      {/* Main Section Heading */}
      <div
        className={`space-y-2 transition-all duration-700 delay-100 ${
          isVisible || prefersReducedMotion
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-6'
        }`}
      >
        <h2
          id="about-therapist-heading"
          className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.18]"
        >
          {heading}
        </h2>
        {subheading && (
          <p className="text-sm sm:text-base font-serif italic text-emerald-200/80 leading-relaxed">
            &ldquo;{subheading}&rdquo;
          </p>
        )}
      </div>

      {/* Meet Introduction & Bio Paragraphs */}
      <div
        className={`space-y-4 text-xs sm:text-sm text-zinc-300 leading-relaxed transition-all duration-700 delay-200 ${
          isVisible || prefersReducedMotion
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="flex items-center gap-2 text-white font-serif text-lg font-bold">
          <span>Meet {therapist.name}</span>
          <span className="text-xs font-sans font-normal text-emerald-400 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-800/40">
            {therapist.title}
          </span>
        </div>

        {therapist.bioParagraphs.map((paragraph: string, idx: number) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {/* Professional Credentials & Experience Row */}
      <Credentials isVisible={isVisible} prefersReducedMotion={prefersReducedMotion} />

      {/* Counseling Philosophy & Pillars */}
      <CounselingApproach isVisible={isVisible} prefersReducedMotion={prefersReducedMotion} />

      {/* Next Step Action Button */}
      <AboutCTA
        isVisible={isVisible}
        prefersReducedMotion={prefersReducedMotion}
        onExploreServices={onExploreServices}
      />
    </div>
  );
};
