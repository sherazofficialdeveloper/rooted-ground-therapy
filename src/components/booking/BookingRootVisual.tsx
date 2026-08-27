import React from 'react';

interface BookingRootVisualProps {
  scrollProgress: number; // 0 to 1
  prefersReducedMotion?: boolean;
}

export const BookingRootVisual: React.FC<BookingRootVisualProps> = ({
  scrollProgress,
  prefersReducedMotion = false,
}) => {
  // Staged growth calculation for booking section
  // As booking section enters viewport (0.0 to 1.0), root grows and settles beside card
  const progress = prefersReducedMotion ? 1 : Math.min(1, Math.max(0, scrollProgress * 1.3));

  // Stroke dashoffset for SVG paths
  const mainTrunkDash = 700 * (1 - Math.min(1, Math.max(0, progress * 1.8)));
  const leftBranchDash = 900 * (1 - Math.min(1, Math.max(0, (progress - 0.1) * 1.6)));
  const rightBranchDash = 900 * (1 - Math.min(1, Math.max(0, (progress - 0.15) * 1.6)));
  const tendrilsDash = 500 * (1 - Math.min(1, Math.max(0, (progress - 0.25) * 1.5)));

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
      aria-hidden="true"
    >
      {/* Subterranean organic lighting & soil gradient */}
      <div className="absolute inset-0 bg-radial from-[#0c1810]/40 via-[#070b08]/80 to-[#050806]" />
      
      {/* Seamless blend from top */}
      <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#0A0A0A] to-transparent z-10" />

      {/* ========================================================================= */}
      {/* 1. DESKTOP BOOKING ROOT SYSTEM (hidden on mobile, block on md+)          */}
      {/* ========================================================================= */}
      <svg
        viewBox="0 0 1440 750"
        className="hidden md:block w-full h-full object-cover filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.9)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          <linearGradient id="bookingBarkGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4a3728" />
            <stop offset="30%" stopColor="#3d2b1f" />
            <stop offset="70%" stopColor="#2c1e15" />
            <stop offset="100%" stopColor="#1a120c" />
          </linearGradient>

          <linearGradient id="bookingNutrientGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4e8a60" />
            <stop offset="50%" stopColor="#2d5e3f" />
            <stop offset="100%" stopColor="#163824" />
          </linearGradient>

          <filter id="bookingRootShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000000" floodOpacity="0.85" />
          </filter>
        </defs>

        {/* Central Incoming Taproot from preceding sections */}
        <g filter="url(#bookingRootShadow)">
          <path
            d="M 720 0 C 720 60, 710 110, 690 170 C 660 250, 620 310, 560 400 C 490 500, 440 610, 410 750"
            stroke="url(#bookingBarkGradient)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={leftBranchDash}
          />
          <path
            d="M 720 0 C 720 60, 710 110, 690 170 C 660 250, 620 310, 560 400 C 490 500, 440 610, 410 750"
            stroke="url(#bookingNutrientGlow)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={leftBranchDash}
            opacity={0.7}
          />

          {/* Right Root Arch Framing Booking Section */}
          <path
            d="M 690 170 C 760 200, 840 230, 920 280 C 1010 340, 1060 440, 1080 580 C 1090 640, 1080 700, 1070 750"
            stroke="url(#bookingBarkGradient)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={rightBranchDash}
          />
          <path
            d="M 690 170 C 760 200, 840 230, 920 280 C 1010 340, 1060 440, 1080 580 C 1090 640, 1080 700, 1070 750"
            stroke="url(#bookingNutrientGlow)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={rightBranchDash}
            opacity={0.65}
          />

          {/* Fine Lateral Ground Anchors */}
          <path
            d="M 560 400 Q 480 440, 360 490 T 260 620"
            stroke="url(#bookingBarkGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="500"
            strokeDashoffset={tendrilsDash}
            opacity={0.6}
          />
          <path
            d="M 920 280 Q 1000 320, 1140 370 T 1240 500"
            stroke="url(#bookingBarkGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="500"
            strokeDashoffset={tendrilsDash}
            opacity={0.6}
          />
        </g>
      </svg>

      {/* ========================================================================= */}
      {/* 2. MOBILE DEDICATED BOOKING ROOT SYSTEM (block on mobile, hidden on md+)   */}
      {/* ========================================================================= */}
      <svg
        viewBox="0 0 390 850"
        className="block md:hidden w-full h-full object-cover filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.9)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          <linearGradient id="mobileBookingBark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4a3728" />
            <stop offset="35%" stopColor="#3d2b1f" />
            <stop offset="75%" stopColor="#2c1e15" />
            <stop offset="100%" stopColor="#1a120c" />
          </linearGradient>

          <linearGradient id="mobileBookingGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4e8a60" />
            <stop offset="50%" stopColor="#2d5e3f" />
            <stop offset="100%" stopColor="#163824" />
          </linearGradient>
        </defs>

        {/* Incoming Root from Top Center (Seamless connection from preceding section) */}
        <g>
          {/* Main descending trunk */}
          <path
            d="M 195 0 C 195 40, 185 80, 175 130"
            stroke="url(#mobileBookingBark)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray="400"
            strokeDashoffset={mainTrunkDash * 0.6}
          />
          <path
            d="M 195 0 C 195 40, 185 80, 175 130"
            stroke="url(#mobileBookingGlow)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="400"
            strokeDashoffset={mainTrunkDash * 0.6}
            opacity={0.8}
          />

          {/* Left Branch Framing Mobile Booking Card Outer Left Edge */}
          <path
            d="M 175 130 C 120 170, 55 220, 42 320 C 28 420, 36 540, 44 680 C 48 740, 56 800, 60 850"
            stroke="url(#mobileBookingBark)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={leftBranchDash}
          />
          <path
            d="M 175 130 C 120 170, 55 220, 42 320 C 28 420, 36 540, 44 680 C 48 740, 56 800, 60 850"
            stroke="url(#mobileBookingGlow)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={leftBranchDash}
            opacity={0.7}
          />

          {/* Right Branch Framing Mobile Booking Card Outer Right Edge */}
          <path
            d="M 175 130 C 230 170, 310 220, 345 320 C 362 420, 354 540, 346 680 C 342 740, 334 800, 330 850"
            stroke="url(#mobileBookingBark)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={rightBranchDash}
          />
          <path
            d="M 175 130 C 230 170, 310 220, 345 320 C 362 420, 354 540, 346 680 C 342 740, 334 800, 330 850"
            stroke="url(#mobileBookingGlow)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={rightBranchDash}
            opacity={0.65}
          />

          {/* Fine Capillary Root Settling Gently Behind the Card Top Frame */}
          <path
            d="M 175 130 Q 195 180, 195 240"
            stroke="url(#mobileBookingBark)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="300"
            strokeDashoffset={tendrilsDash}
            opacity={0.6}
          />
        </g>
      </svg>
    </div>
  );
};
