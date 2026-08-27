import React from 'react';
import { RESILIENCE_CONTENT } from '../../config/resilienceContent';

interface ResilienceIntroProps {
  isVisible: boolean;
  prefersReducedMotion?: boolean;
}

export const ResilienceIntro: React.FC<ResilienceIntroProps> = ({
  isVisible,
  prefersReducedMotion = false,
}) => {
  const { eyebrow, heading, supportingText } = RESILIENCE_CONTENT;

  return (
    <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 lg:mb-16 space-y-3.5 sm:space-y-4 relative z-10 px-4">
      {/* Eyebrow */}
      <div
        className={`transition-all duration-700 ease-out ${
          isVisible || prefersReducedMotion
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4'
        }`}
      >
        <span className="inline-block text-[11px] sm:text-[12px] md:text-[13px] font-sans font-semibold tracking-[0.22em] text-[#86A789] uppercase">
          {eyebrow}
        </span>
      </div>

      {/* Main Section Heading */}
      <h2
        id="resilience-main-heading"
        className={`font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-semibold text-[#F4F1EA] tracking-tight leading-[1.12] transition-all duration-700 delay-100 ease-out ${
          isVisible || prefersReducedMotion
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-5'
        }`}
      >
        {heading}
      </h2>

      {/* Supporting Text */}
      <p
        className={`text-[15px] sm:text-base md:text-[17px] text-[#C4D1BF]/90 font-sans leading-relaxed max-w-2xl mx-auto transition-all duration-700 delay-200 ease-out ${
          isVisible || prefersReducedMotion
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-5'
        }`}
      >
        {supportingText}
      </p>
    </div>
  );
};
