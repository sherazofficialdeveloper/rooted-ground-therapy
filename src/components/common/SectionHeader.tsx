import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  supportingText?: string;
  alignment?: 'center' | 'left';
  className?: string;
  headingClassName?: string;
  id?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  heading,
  supportingText,
  alignment = 'center',
  className = '',
  headingClassName = '',
  id,
}) => {
  const isCenter = alignment === 'center';

  return (
    <div
      className={`space-y-4 ${
        isCenter ? 'text-center max-w-3xl mx-auto' : 'text-left max-w-2xl'
      } ${className}`}
    >
      {/* Eyebrow Label */}
      <div className={`flex ${isCenter ? 'justify-center' : 'justify-start'}`}>
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#183D2B]/40 border border-[#476B52]/40 text-[#476B52] text-[11px] sm:text-xs font-mono font-bold tracking-[0.14em] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#476B52]" />
          {eyebrow}
        </span>
      </div>

      {/* Heading in Cormorant Garamond */}
      <h2
        id={id}
        className={`font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold tracking-tight text-[#F4F1EA] leading-[1.08] ${headingClassName}`}
      >
        {heading}
      </h2>

      {/* Supporting Text in Manrope */}
      {supportingText && (
        <p className="text-sm sm:text-base md:text-lg text-[#B8B8B0] font-sans leading-[1.65] max-w-2xl mx-auto">
          {supportingText}
        </p>
      )}
    </div>
  );
};
