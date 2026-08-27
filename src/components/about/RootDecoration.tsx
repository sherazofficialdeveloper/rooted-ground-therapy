import React from 'react';

interface RootDecorationProps {
  scrollProgress: number; // 0 to 1 as Section 2 scrolls through viewport
  prefersReducedMotion?: boolean;
}

export const RootDecoration: React.FC<RootDecorationProps> = ({
  scrollProgress,
  prefersReducedMotion = false,
}) => {
  // Calculate progressive reveal along the SVG path
  const rootDrawProgress = prefersReducedMotion
    ? 1
    : Math.max(0, Math.min(1, scrollProgress * 1.4));
  const strokeDashoffset = 1200 * (1 - rootDrawProgress);

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
      aria-hidden="true"
    >
      {/* Background subterranean ambient soil lighting and texture */}
      <div className="absolute inset-0 bg-radial from-[#0d1c15]/30 via-transparent to-transparent opacity-60 blur-3xl" />

      {/* High-Fidelity SVG Root Network continuing from Hero down through Section 2 */}
      <svg
        viewBox="0 0 1440 900"
        className="w-full h-full object-cover filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Organic Wood/Bark Gradient matching Hero Tree */}
          <linearGradient id="sec2BarkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#453123" />
            <stop offset="35%" stopColor="#36251a" />
            <stop offset="70%" stopColor="#241710" />
            <stop offset="100%" stopColor="#150e09" />
          </linearGradient>

          {/* Subterranean Nutrient Path */}
          <linearGradient id="sec2NutrientGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#254234" />
            <stop offset="60%" stopColor="#172b22" />
            <stop offset="100%" stopColor="#0b1712" />
          </linearGradient>

          {/* Root Soft Shadow */}
          <filter id="sec2RootShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000000" floodOpacity="0.9" />
          </filter>
        </defs>

        {/* 1. Main Left-Center Anchor Root: Enters from top center (connecting from Hero center root), curves gently behind the therapist image */}
        <path
          d="M 720 -10 C 680 120, 480 220, 440 380 C 400 540, 490 700, 450 910"
          stroke="url(#sec2BarkGrad)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray="1200"
          strokeDashoffset={strokeDashoffset}
          filter="url(#sec2RootShadow)"
          className="transition-all duration-200"
        />
        <path
          d="M 720 -10 C 680 120, 480 220, 440 380 C 400 540, 490 700, 450 910"
          stroke="url(#sec2NutrientGrad)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="1200"
          strokeDashoffset={strokeDashoffset}
          opacity={0.65}
          className="transition-all duration-200"
        />

        {/* 2. Tendril Branch Weaving into the Bio / Approach container on the right */}
        <path
          d="M 460 300 C 600 360, 780 440, 920 540 C 1040 630, 1100 760, 1140 910"
          stroke="url(#sec2BarkGrad)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="1200"
          strokeDashoffset={strokeDashoffset * 1.15}
          filter="url(#sec2RootShadow)"
          opacity={0.85}
          className="transition-all duration-200"
        />

        {/* 3. Outer Left Supporting Taproot: Enters from Hero left boundary, framing the photo frame */}
        <path
          d="M 240 -10 C 180 160, 140 340, 180 520 C 220 700, 160 840, 120 910"
          stroke="url(#sec2BarkGrad)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="1200"
          strokeDashoffset={strokeDashoffset * 1.1}
          filter="url(#sec2RootShadow)"
          opacity={0.75}
          className="transition-all duration-200"
        />

        {/* 4. Fine capillary roots anchoring into soil */}
        <path
          d="M 440 380 Q 360 420 320 500"
          stroke="url(#sec2BarkGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="400"
          strokeDashoffset={strokeDashoffset > 600 ? 400 : 0}
          opacity={0.6}
        />
        <path
          d="M 920 540 Q 1000 580 1060 680"
          stroke="url(#sec2BarkGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="400"
          strokeDashoffset={strokeDashoffset > 400 ? 400 : 0}
          opacity={0.6}
        />
      </svg>

      {/* Bottom Soil Blend Gradient preparing for future Services section */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#040705] via-[#040705]/80 to-transparent z-10" />
    </div>
  );
};
