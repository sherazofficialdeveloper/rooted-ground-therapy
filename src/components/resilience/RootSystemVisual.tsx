import React from 'react';

interface RootSystemVisualProps {
  scrollProgress: number; // 0 to 1
  hoveredService: 'individual' | 'couples' | 'group' | null;
  prefersReducedMotion?: boolean;
}

export const RootSystemVisual: React.FC<RootSystemVisualProps> = ({
  scrollProgress,
  hoveredService,
  prefersReducedMotion = false,
}) => {
  // Staged growth calculation for the distinct pathways tied to scroll progress
  // Progress scales smoothly from 0 to 1
  const progress = prefersReducedMotion ? 1 : Math.min(1, Math.max(0, scrollProgress * 1.2));

  // =========================================================================
  // Desktop Staged Dashoffsets (0.0 to 1.0)
  // =========================================================================
  const deskMainTrunkDash = 800 * (1 - Math.min(1, Math.max(0, progress * 2.2)));
  const deskLeftBranchDash = 1200 * (1 - Math.min(1, Math.max(0, (progress - 0.1) * 1.8)));
  const deskCenterBranchDash = 1000 * (1 - Math.min(1, Math.max(0, (progress - 0.15) * 1.8)));
  const deskRightBranchDash = 1200 * (1 - Math.min(1, Math.max(0, (progress - 0.2) * 1.8)));
  const deskTendrilsDash = 600 * (1 - Math.min(1, Math.max(0, (progress - 0.3) * 1.6)));

  // =========================================================================
  // Mobile Staged Dashoffsets (Progressive downward cascade through stacked cards)
  // =========================================================================
  // Stage 1 (0.0 - 0.28): Main root enters from top center (Hero) down to Card 1
  const mobTopTrunkDash = 400 * (1 - Math.min(1, Math.max(0, progress * 3.5)));
  // Stage 2 (0.15 - 0.45): Card 1 (Individual) branch unfolds & cradles Card 1
  const mobCard1Dash = 800 * (1 - Math.min(1, Math.max(0, (progress - 0.12) * 3.0)));
  // Stage 3 (0.28 - 0.60): Connecting root continues down past Card 1 to Card 2
  const mobMidTrunk1Dash = 500 * (1 - Math.min(1, Math.max(0, (progress - 0.25) * 2.8)));
  // Stage 4 (0.40 - 0.75): Card 2 (Couples) dual strands unfold & knot around Card 2
  const mobCard2Dash = 900 * (1 - Math.min(1, Math.max(0, (progress - 0.38) * 2.6)));
  // Stage 5 (0.55 - 0.85): Connecting root continues down past Card 2 to Card 3
  const mobMidTrunk2Dash = 500 * (1 - Math.min(1, Math.max(0, (progress - 0.50) * 2.6)));
  // Stage 6 (0.65 - 0.95): Card 3 (Group) communal cluster expands around Card 3
  const mobCard3Dash = 900 * (1 - Math.min(1, Math.max(0, (progress - 0.62) * 2.5)));
  // Stage 7 (0.75 - 1.0): Deep taproot exits section bottom toward subsequent sections
  const mobBottomTrunkDash = 400 * (1 - Math.min(1, Math.max(0, (progress - 0.72) * 2.5)));

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
      aria-hidden="true"
    >
      {/* Subterranean organic soil strata gradient & atmosphere */}
      <div className="absolute inset-0 bg-radial from-[#08120c]/60 via-[#050806]/90 to-[#040605]" />
      {/* Seamless top blend with Hero bottom */}
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#050806] via-[#050806]/80 to-transparent z-10" />

      {/* ========================================================================= */}
      {/* 1. DESKTOP ROOT SYSTEM (hidden on mobile, block on md+)                    */}
      {/* ========================================================================= */}
      <svg
        viewBox="0 0 1440 900"
        className="hidden md:block w-full h-full object-cover filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          {/* Organic Bark Gradient */}
          <linearGradient id="barkGradientMaster" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4a3728" />
            <stop offset="25%" stopColor="#3d2b1f" />
            <stop offset="65%" stopColor="#2c1e15" />
            <stop offset="100%" stopColor="#1a120c" />
          </linearGradient>

          {/* Root Nutrient Glow (Emerald Green Subterranean Life) */}
          <linearGradient id="nutrientGlowStandard" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#345c47" />
            <stop offset="50%" stopColor="#224231" />
            <stop offset="100%" stopColor="#102419" />
          </linearGradient>

          {/* Active Highlight Nutrient Glow */}
          <linearGradient id="nutrientGlowActive" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5db384" />
            <stop offset="50%" stopColor="#367a57" />
            <stop offset="100%" stopColor="#1b422d" />
          </linearGradient>

          {/* Couples Amber Warmth Glow */}
          <linearGradient id="nutrientGlowCouplesActive" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d49b55" />
            <stop offset="50%" stopColor="#8c5e2d" />
            <stop offset="100%" stopColor="#472b12" />
          </linearGradient>

          {/* Natural Root Drop Shadow */}
          <filter id="rootShadowSec" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000000" floodOpacity="0.85" />
          </filter>
        </defs>

        {/* 0. CONTINUING CENTRAL TRUNK (Entering from y=0 and splitting at y=160) */}
        <g filter="url(#rootShadowSec)">
          <path
            d="M 720 0 C 720 50, 715 100, 720 160"
            stroke="url(#barkGradientMaster)"
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray="800"
            strokeDashoffset={deskMainTrunkDash}
          />
          <path
            d="M 720 0 C 720 50, 715 100, 720 160"
            stroke="url(#nutrientGlowStandard)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="800"
            strokeDashoffset={deskMainTrunkDash}
            opacity={0.7}
          />

          {/* Upper Lateral Cross-Weave (Unifying the 3 roots into one singular ecosystem) */}
          <path
            d="M 240 0 C 380 70, 560 120, 720 160 C 880 120, 1060 70, 1200 0"
            stroke="url(#barkGradientMaster)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="1400"
            strokeDashoffset={deskMainTrunkDash * 1.4}
            opacity={0.7}
          />
        </g>

        {/* 1. ROOT 01: INDIVIDUAL COUNSELING (Left Main Pathway -> Card 01 at x=240) */}
        <g
          filter="url(#rootShadowSec)"
          className="transition-all duration-300"
          opacity={hoveredService === 'couples' || hoveredService === 'group' ? 0.75 : 1}
        >
          <path
            d="M 720 160 C 580 200, 360 260, 260 380 C 220 430, 240 500, 240 580"
            stroke={hoveredService === 'individual' ? '#634733' : 'url(#barkGradientMaster)'}
            strokeWidth={hoveredService === 'individual' ? '14' : '12'}
            strokeLinecap="round"
            strokeDasharray="1200"
            strokeDashoffset={deskLeftBranchDash}
          />
          <path
            d="M 720 160 C 580 200, 360 260, 260 380 C 220 430, 240 500, 240 580"
            stroke={hoveredService === 'individual' ? 'url(#nutrientGlowActive)' : 'url(#nutrientGlowStandard)'}
            strokeWidth={hoveredService === 'individual' ? '5.5' : '3.5'}
            strokeLinecap="round"
            strokeDasharray="1200"
            strokeDashoffset={deskLeftBranchDash}
            opacity={hoveredService === 'individual' ? 0.95 : 0.6}
          />
          <path
            d="M 240 0 C 230 120, 250 240, 260 380"
            stroke="url(#barkGradientMaster)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray="800"
            strokeDashoffset={deskLeftBranchDash}
            opacity={0.8}
          />
          <path
            d="M 360 260 Q 280 320, 160 380 T 120 540"
            stroke="url(#barkGradientMaster)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="600"
            strokeDashoffset={deskTendrilsDash}
            opacity={0.65}
          />
          <path
            d="M 260 380 Q 300 450, 280 560"
            stroke="url(#barkGradientMaster)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="400"
            strokeDashoffset={deskTendrilsDash}
            opacity={0.6}
          />
        </g>

        {/* 2. ROOT 02: COUPLES COUNSELING (Center Dual Pathway -> Card 02 at x=720) */}
        <g
          filter="url(#rootShadowSec)"
          className="transition-all duration-300"
          opacity={hoveredService === 'individual' || hoveredService === 'group' ? 0.75 : 1}
        >
          <path
            d="M 720 160 C 700 240, 740 320, 710 420 C 695 480, 720 520, 720 580"
            stroke={hoveredService === 'couples' ? '#6e5039' : 'url(#barkGradientMaster)'}
            strokeWidth={hoveredService === 'couples' ? '12' : '10'}
            strokeLinecap="round"
            strokeDasharray="1000"
            strokeDashoffset={deskCenterBranchDash}
          />
          <path
            d="M 720 160 C 740 240, 700 320, 730 420 C 745 480, 720 520, 720 580"
            stroke={hoveredService === 'couples' ? '#6e5039' : 'url(#barkGradientMaster)'}
            strokeWidth={hoveredService === 'couples' ? '10' : '8'}
            strokeLinecap="round"
            strokeDasharray="1000"
            strokeDashoffset={deskCenterBranchDash}
          />
          <path
            d="M 720 160 C 720 280, 715 420, 720 580"
            stroke={hoveredService === 'couples' ? 'url(#nutrientGlowCouplesActive)' : 'url(#nutrientGlowStandard)'}
            strokeWidth={hoveredService === 'couples' ? '5.5' : '3.5'}
            strokeLinecap="round"
            strokeDasharray="1000"
            strokeDashoffset={deskCenterBranchDash}
            opacity={hoveredService === 'couples' ? 0.95 : 0.6}
          />
          <path
            d="M 700 240 Q 640 300, 620 400 T 600 520"
            stroke="url(#barkGradientMaster)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="600"
            strokeDashoffset={deskTendrilsDash}
            opacity={0.6}
          />
          <path
            d="M 740 240 Q 800 300, 820 400 T 840 520"
            stroke="url(#barkGradientMaster)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="600"
            strokeDashoffset={deskTendrilsDash}
            opacity={0.6}
          />
        </g>

        {/* 3. ROOT 03: GROUP COUNSELING (Right Multi-Tendril -> Card 03 at x=1200) */}
        <g
          filter="url(#rootShadowSec)"
          className="transition-all duration-300"
          opacity={hoveredService === 'individual' || hoveredService === 'couples' ? 0.75 : 1}
        >
          <path
            d="M 720 160 C 860 200, 1080 260, 1180 380 C 1220 430, 1200 500, 1200 580"
            stroke={hoveredService === 'group' ? '#634733' : 'url(#barkGradientMaster)'}
            strokeWidth={hoveredService === 'group' ? '14' : '12'}
            strokeLinecap="round"
            strokeDasharray="1200"
            strokeDashoffset={deskRightBranchDash}
          />
          <path
            d="M 720 160 C 860 200, 1080 260, 1180 380 C 1220 430, 1200 500, 1200 580"
            stroke={hoveredService === 'group' ? 'url(#nutrientGlowActive)' : 'url(#nutrientGlowStandard)'}
            strokeWidth={hoveredService === 'group' ? '5.5' : '3.5'}
            strokeLinecap="round"
            strokeDasharray="1200"
            strokeDashoffset={deskRightBranchDash}
            opacity={hoveredService === 'group' ? 0.95 : 0.6}
          />
          <path
            d="M 1200 0 C 1210 120, 1190 240, 1180 380"
            stroke="url(#barkGradientMaster)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray="800"
            strokeDashoffset={deskRightBranchDash}
            opacity={0.8}
          />
          <path
            d="M 1080 260 Q 1160 320, 1280 380 T 1320 540"
            stroke="url(#barkGradientMaster)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="600"
            strokeDashoffset={deskTendrilsDash}
            opacity={0.65}
          />
          <path
            d="M 1180 380 Q 1140 450, 1160 560"
            stroke="url(#barkGradientMaster)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="400"
            strokeDashoffset={deskTendrilsDash}
            opacity={0.6}
          />
        </g>
      </svg>

      {/* ========================================================================= */}
      {/* 2. DEDICATED MOBILE ROOT SYSTEM (block on mobile, hidden on md+)          */}
      {/* Matches vertical single-column card stack and grows downward smoothly     */}
      {/* ========================================================================= */}
      <svg
        viewBox="0 0 390 1480"
        className="block md:hidden w-full h-full object-cover filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.9)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          {/* Mobile Bark Gradient */}
          <linearGradient id="mobBarkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4a3728" />
            <stop offset="30%" stopColor="#3d2b1f" />
            <stop offset="70%" stopColor="#2c1e15" />
            <stop offset="100%" stopColor="#1a120c" />
          </linearGradient>

          {/* Mobile Emerald Life Glow */}
          <linearGradient id="mobEmeraldGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4e8a60" />
            <stop offset="50%" stopColor="#2d5e3f" />
            <stop offset="100%" stopColor="#163824" />
          </linearGradient>

          {/* Mobile Amber Couples Glow */}
          <linearGradient id="mobAmberGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d49b55" />
            <stop offset="50%" stopColor="#8c5e2d" />
            <stop offset="100%" stopColor="#472b12" />
          </linearGradient>
        </defs>

        {/* 1. TOP MAIN INFLOW FROM HERO (Continuous trunk entering at x=195, y=0) */}
        <g>
          <path
            d="M 195 0 C 195 50, 190 100, 195 160"
            stroke="url(#mobBarkGrad)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="400"
            strokeDashoffset={mobTopTrunkDash}
          />
          <path
            d="M 195 0 C 195 50, 190 100, 195 160"
            stroke="url(#mobEmeraldGlow)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="400"
            strokeDashoffset={mobTopTrunkDash}
            opacity={0.8}
          />
        </g>

        {/* 2. CARD 1: INDIVIDUAL COUNSELING ROOT BRANCH (Reaches top and left of Card 1) */}
        <g>
          {/* Main Left Curve framing Card 1 */}
          <path
            d="M 195 160 C 130 190, 60 240, 42 320 C 28 390, 36 480, 44 580"
            stroke="url(#mobBarkGrad)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="800"
            strokeDashoffset={mobCard1Dash}
          />
          <path
            d="M 195 160 C 130 190, 60 240, 42 320 C 28 390, 36 480, 44 580"
            stroke="url(#mobEmeraldGlow)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="800"
            strokeDashoffset={mobCard1Dash}
            opacity={0.75}
          />
          {/* Top Node Clasp directly connecting into Card 1 top */}
          <path
            d="M 195 160 Q 170 195, 195 230"
            stroke="url(#mobBarkGrad)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="200"
            strokeDashoffset={mobCard1Dash * 0.4}
          />
        </g>

        {/* 3. MID TRUNK 1: CONTINUING ROOT FROM CARD 1 TO CARD 2 */}
        <g>
          <path
            d="M 195 160 C 205 270, 185 410, 195 560"
            stroke="url(#mobBarkGrad)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="500"
            strokeDashoffset={mobMidTrunk1Dash}
          />
          <path
            d="M 195 160 C 205 270, 185 410, 195 560"
            stroke="url(#mobEmeraldGlow)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="500"
            strokeDashoffset={mobMidTrunk1Dash}
            opacity={0.7}
          />
        </g>

        {/* 4. CARD 2: MARRIAGE & COUPLES COUNSELING DUAL INTERTWINED STRANDS */}
        <g>
          {/* Intertwined Strand A */}
          <path
            d="M 195 560 C 160 620, 230 680, 185 760 C 150 840, 210 920, 195 990"
            stroke="url(#mobBarkGrad)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={mobCard2Dash}
          />
          {/* Intertwined Strand B */}
          <path
            d="M 195 560 C 230 620, 160 680, 205 760 C 240 840, 180 920, 195 990"
            stroke="url(#mobBarkGrad)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={mobCard2Dash}
          />
          {/* Amber Core Nutrient Stream */}
          <path
            d="M 195 560 C 190 670, 200 810, 195 990"
            stroke="url(#mobAmberGlow)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={mobCard2Dash}
            opacity={0.85}
          />
          {/* Right Lateral Framing Tendril */}
          <path
            d="M 195 620 Q 320 680, 345 780 T 340 940"
            stroke="url(#mobBarkGrad)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="600"
            strokeDashoffset={mobCard2Dash * 0.8}
            opacity={0.7}
          />
        </g>

        {/* 5. MID TRUNK 2: CONTINUING ROOT FROM CARD 2 TO CARD 3 */}
        <g>
          <path
            d="M 195 990 C 190 1020, 200 1060, 195 1100"
            stroke="url(#mobBarkGrad)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="500"
            strokeDashoffset={mobMidTrunk2Dash}
          />
          <path
            d="M 195 990 C 190 1020, 200 1060, 195 1100"
            stroke="url(#mobEmeraldGlow)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="500"
            strokeDashoffset={mobMidTrunk2Dash}
            opacity={0.7}
          />
        </g>

        {/* 6. CARD 3: GROUP COUNSELING COMMUNAL CLUSTER */}
        <g>
          {/* Left Communal Flank */}
          <path
            d="M 195 1100 C 120 1140, 60 1200, 48 1290 C 38 1360, 45 1420, 52 1480"
            stroke="url(#mobBarkGrad)"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={mobCard3Dash}
          />
          <path
            d="M 195 1100 C 120 1140, 60 1200, 48 1290 C 38 1360, 45 1420, 52 1480"
            stroke="url(#mobEmeraldGlow)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={mobCard3Dash}
            opacity={0.7}
          />
          {/* Right Communal Flank */}
          <path
            d="M 195 1100 C 270 1140, 330 1200, 342 1290 C 352 1360, 345 1420, 338 1480"
            stroke="url(#mobBarkGrad)"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={mobCard3Dash}
          />
          <path
            d="M 195 1100 C 270 1140, 330 1200, 342 1290 C 352 1360, 345 1420, 338 1480"
            stroke="url(#mobEmeraldGlow)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={mobCard3Dash}
            opacity={0.7}
          />
        </g>

        {/* 7. BOTTOM OUTFLOW: CONTINUING DOWNWARD TO SUBSEQUENT SECTIONS */}
        <g>
          <path
            d="M 195 1100 C 195 1200, 190 1320, 195 1480"
            stroke="url(#mobBarkGrad)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="400"
            strokeDashoffset={mobBottomTrunkDash}
          />
          <path
            d="M 195 1100 C 195 1200, 190 1320, 195 1480"
            stroke="url(#mobEmeraldGlow)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="400"
            strokeDashoffset={mobBottomTrunkDash}
            opacity={0.75}
          />
        </g>
      </svg>
    </div>
  );
};

