import React from 'react';
import { ResilienceServiceItem } from '../../config/resilienceContent';
import { ArrowRight } from 'lucide-react';

interface RootConnectedCardProps {
  service: ResilienceServiceItem;
  index: number;
  isRevealed: boolean;
  isHovered: boolean;
  isRootConnected?: boolean;
  onHoverChange: (isHovered: boolean) => void;
  onExplore?: () => void;
}

export const RootConnectedCard: React.FC<RootConnectedCardProps> = ({
  service,
  index,
  isRevealed,
  isHovered,
  isRootConnected = true,
  onHoverChange,
  onExplore,
}) => {
  const isHighlighted = isHovered || isRootConnected;

  return (
    <div
      className="relative flex flex-col justify-between group"
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
    >
      {/* ========================================================================= */}
      {/* ORGANIC ROOT ENTRY NODE AT TOP EDGE (Option A / B: Physical Root Entry)  */}
      {/* ========================================================================= */}
      <div
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-8 pointer-events-none z-20 flex items-center justify-center overflow-visible"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 64 32"
          className="w-16 h-8 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {service.rootType === 'single' && (
            /* Root 01: Single solid root entering the card */
            <g className="transition-all duration-300">
              <path
                d="M 32 0 Q 32 16 32 30"
                stroke={isHighlighted ? '#6e503b' : '#4a3728'}
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M 32 0 Q 32 16 32 30"
                stroke={isHighlighted ? '#4e8a60' : '#264233'}
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity={isHighlighted ? 0.95 : 0.6}
              />
              {/* Fine root capillaries clutching top rim */}
              <path
                d="M 32 20 Q 24 24 16 28"
                stroke="#3d2b1f"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M 32 20 Q 40 24 48 28"
                stroke="#3d2b1f"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          )}

          {service.rootType === 'dual' && (
            /* Root 02: Intertwined dual roots entering the card */
            <g className="transition-all duration-300">
              <path
                d="M 24 0 Q 28 14 30 30"
                stroke={isHighlighted ? '#6e503b' : '#4a3728'}
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M 40 0 Q 36 14 34 30"
                stroke={isHighlighted ? '#6e503b' : '#4a3728'}
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M 24 0 Q 28 14 30 30"
                stroke={isHighlighted ? '#a67c42' : '#3e301f'}
                strokeWidth="2"
                strokeLinecap="round"
                opacity={isHighlighted ? 0.95 : 0.6}
              />
              <path
                d="M 40 0 Q 36 14 34 30"
                stroke={isHighlighted ? '#a67c42' : '#3e301f'}
                strokeWidth="2"
                strokeLinecap="round"
                opacity={isHighlighted ? 0.95 : 0.6}
              />
              {/* Interlocking knot */}
              <circle cx="32" cy="18" r="4" fill="#38261a" />
            </g>
          )}

          {service.rootType === 'multi' && (
            /* Root 03: Multi-tendril root network entering the card */
            <g className="transition-all duration-300">
              <path
                d="M 20 0 Q 24 16 28 30"
                stroke={isHighlighted ? '#6e503b' : '#4a3728'}
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M 32 0 Q 32 16 32 30"
                stroke={isHighlighted ? '#6e503b' : '#4a3728'}
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M 44 0 Q 40 16 36 30"
                stroke={isHighlighted ? '#6e503b' : '#4a3728'}
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M 32 0 Q 32 16 32 30"
                stroke={isHighlighted ? '#4e8a60' : '#264233'}
                strokeWidth="2"
                strokeLinecap="round"
                opacity={isHighlighted ? 0.95 : 0.6}
              />
              {/* Fine outward capillary spread */}
              <path
                d="M 20 12 Q 12 20 8 28"
                stroke="#3d2b1f"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M 44 12 Q 52 20 56 28"
                stroke="#3d2b1f"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>
          )}
        </svg>
      </div>

      {/* ========================================================================= */}
      {/* SERVICE CARD CONTAINER                                                    */}
      {/* ========================================================================= */}
      <article
        id={`service-card-${service.id}`}
        aria-labelledby={`service-title-${service.id}`}
        onClick={onExplore}
        className={`relative w-full h-[320px] sm:h-[340px] p-7 sm:p-8 rounded-[20px] bg-[#111713] cursor-pointer flex flex-col justify-between select-none transition-all duration-500 ease-out z-10 ${
          isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        } ${
          isHovered
            ? '-translate-y-1 border border-emerald-600/40 bg-[#141d18] shadow-[0_12px_28px_rgba(0,0,0,0.6)]'
            : isRootConnected
            ? 'border border-[#476B52]/35 bg-[#121914] shadow-[0_8px_24px_rgba(10,25,18,0.3)]'
            : 'border border-white/[0.08] hover:-translate-y-1 hover:border-white/[0.14] hover:bg-[#131915]'
        }`}
        style={{
          transitionDelay: `${index * 120}ms`,
        }}
      >
        {/* Subtle Top-Edge Wood Knot Accent Highlight */}
        <div
          className={`absolute top-0 inset-x-8 h-[1px] transition-opacity duration-500 pointer-events-none ${
            isRootConnected
              ? 'bg-gradient-to-r from-transparent via-[#86A789]/50 to-transparent opacity-100'
              : 'bg-gradient-to-r from-transparent via-[#4a3728]/60 to-transparent opacity-40'
          }`}
          aria-hidden="true"
        />

        {/* Card Header: Number & Category */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[12px] sm:text-[13px] font-mono tracking-widest text-[#86A789] font-medium">
              {service.number}
            </span>
            <span className="text-[11px] sm:text-[12px] font-sans font-semibold tracking-[0.18em] uppercase text-[#A3B899]/80">
              {service.category}
            </span>
          </div>

          {/* Service Title */}
          <h3
            id={`service-title-${service.id}`}
            className="font-serif text-[26px] sm:text-[28px] lg:text-[30px] font-semibold text-[#F4F1EA] tracking-tight leading-[1.15]"
          >
            {service.id === 'individual'
              ? 'Individual Counseling'
              : service.id === 'couples'
              ? 'Marriage & Couples Counseling'
              : 'Group Counseling'}
          </h3>
        </div>

        {/* Card Body: Short Description (2-3 lines max) */}
        <div className="my-auto py-1">
          <p className="text-[14px] sm:text-[15px] font-sans text-[#C4D1BF]/85 leading-relaxed line-clamp-3">
            {service.description}
          </p>
        </div>

        {/* Card Footer: Keywords & Explore CTA */}
        <div className="space-y-3.5 pt-3 border-t border-white/[0.06]">
          {/* Small Keywords */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {(service.keywords || []).map((keyword, kidx) => (
              <span
                key={kidx}
                className="text-[11px] sm:text-[12px] font-sans text-[#A3B899]/75 tracking-wide"
              >
                {keyword}
                {kidx < (service.keywords?.length || 0) - 1 && (
                  <span className="mx-1 text-white/20">·</span>
                )}
              </span>
            ))}
          </div>

          {/* Explore CTA */}
          <div className="flex items-center justify-between text-[13px] sm:text-[14px] font-sans font-medium text-[#F4F1EA] pt-0.5">
            <span
              className={`transition-colors duration-200 ${
                isHovered ? 'text-[#86A789]' : 'group-hover:text-[#86A789]'
              }`}
            >
              Explore Pathway
            </span>
            <ArrowRight
              className={`w-4 h-4 text-[#86A789] transition-transform duration-300 ${
                isHovered ? 'translate-x-1.5' : 'group-hover:translate-x-1.5'
              }`}
            />
          </div>
        </div>
      </article>
    </div>
  );
};
