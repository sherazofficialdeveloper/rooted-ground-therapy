import React, { useMemo } from 'react';
import { HERO_ASSETS } from '../../config/heroAssets';

interface HeroRootsProps {
  scrollProgress: number;
}

export const HeroRoots: React.FC<HeroRootsProps> = ({ scrollProgress }) => {
  // Phase 1 (0-0.2): roots subtle/hidden
  // Phase 2 (0.2-0.45): root crown enters visual focus
  // Phase 3 (0.45-0.7): full subterranean soil depth & branching roots reveal
  // Phase 4 (0.7-1.0): roots reach downward to connect toward future Services
  const rootRevealProgress = Math.max(0, Math.min(1, (scrollProgress - 0.15) / 0.7));
  const soilStrataOpacity = Math.max(0, Math.min(1, (scrollProgress - 0.2) / 0.5));

  // Organic root paths calculation for SVG branches
  // Path 1 (Left branch -> Future Individual Therapy pathway)
  // Path 2 (Center deep taproot -> Future Couples / Core Grounding pathway)
  // Path 3 (Right branch -> Future Group / Community pathway)
  const strokeDashoffset = useMemo(() => {
    return 1000 * (1 - rootRevealProgress);
  }, [rootRevealProgress]);

  return (
    <div
      id="hero-roots-transition-zone"
      className="relative w-full overflow-hidden transition-all duration-300 pointer-events-none"
      style={{
        minHeight: '280px',
        marginTop: '-80px',
      }}
      aria-label="Subterranean root growth visualization"
    >
      {/* Subterranean Soil Strata Texture Layer (fades in as user scrolls deeper) */}
      <div
        className="absolute inset-0 transition-opacity duration-500 overflow-hidden"
        style={{ opacity: soilStrataOpacity }}
      >
        <img
          src={HERO_ASSETS.roots.strataImage}
          alt={HERO_ASSETS.roots.altText}
          className="w-full h-full object-cover object-top opacity-35 mix-blend-luminosity filter brightness-75 contrast-125"
          loading="lazy"
          decoding="async"
        />
        {/* Deep dark gradient overlay keeping background in deep cinematic black */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070a08] via-transparent to-[#050806]" />
        <div className="absolute inset-0 bg-[#070a08]/65" />
      </div>

      {/* Topsoil to Subterranean Soil Blend Gradients */}
      <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#070a08] to-transparent z-10" />
      <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#050806] to-transparent z-10" />

      {/* High-Fidelity SVG Root System with Natural Organic Bark Coloring */}
      <div className="relative max-w-6xl mx-auto h-[320px] sm:h-[400px] z-10 px-4 flex items-center justify-center">
        <svg
          viewBox="0 0 1000 500"
          className="w-full h-full filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.9)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Organic Bark Gradient */}
            <linearGradient id="rootBarkGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4a3728" />
              <stop offset="30%" stopColor="#3d2b1f" />
              <stop offset="70%" stopColor="#2c1e15" />
              <stop offset="100%" stopColor="#1a120c" />
            </linearGradient>

            {/* Subtle Mineral Nutrient Hue */}
            <linearGradient id="rootNutrientGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2e4a3a" />
              <stop offset="50%" stopColor="#1b3327" />
              <stop offset="100%" stopColor="#0d1f16" />
            </linearGradient>

            {/* Root Shadow */}
            <filter id="rootShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000000" floodOpacity="0.8" />
            </filter>
          </defs>

          {/* Tree Base Trunk Connection Block (anchoring into soil) */}
          <path
            d="M 450 0 C 470 40, 480 60, 480 90 L 520 90 C 520 60, 530 40, 550 0 Z"
            fill="url(#rootBarkGradient)"
            opacity={0.9}
          />

          {/* Main Center Taproot (Depth & Stability) */}
          <path
            d="M 500 80 Q 505 160 495 240 T 505 360 T 500 490"
            stroke="url(#rootBarkGradient)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray="1000"
            strokeDashoffset={strokeDashoffset}
            filter="url(#rootShadow)"
            className="transition-all duration-150"
          />
          <path
            d="M 500 80 Q 505 160 495 240 T 505 360 T 500 490"
            stroke="url(#rootNutrientGlow)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="1000"
            strokeDashoffset={strokeDashoffset}
            opacity={0.6}
            className="transition-all duration-150"
          />

          {/* Left Branch (Leading toward Individual Counseling) */}
          <path
            d="M 485 100 Q 420 180 340 240 T 210 330 T 120 480"
            stroke="url(#rootBarkGradient)"
            strokeWidth="11"
            strokeLinecap="round"
            strokeDasharray="1000"
            strokeDashoffset={strokeDashoffset}
            filter="url(#rootShadow)"
            className="transition-all duration-150"
          />
          {/* Left Sub-Tendril */}
          <path
            d="M 340 240 Q 290 310 260 410 T 230 490"
            stroke="url(#rootBarkGradient)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="1000"
            strokeDashoffset={strokeDashoffset * 1.2}
            opacity={0.8}
            className="transition-all duration-150"
          />

          {/* Right Branch (Leading toward Group / Relational Counseling) */}
          <path
            d="M 515 100 Q 580 180 660 240 T 790 330 T 880 480"
            stroke="url(#rootBarkGradient)"
            strokeWidth="11"
            strokeLinecap="round"
            strokeDasharray="1000"
            strokeDashoffset={strokeDashoffset}
            filter="url(#rootShadow)"
            className="transition-all duration-150"
          />
          {/* Right Sub-Tendril */}
          <path
            d="M 660 240 Q 710 310 740 410 T 770 490"
            stroke="url(#rootBarkGradient)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="1000"
            strokeDashoffset={strokeDashoffset * 1.2}
            opacity={0.8}
            className="transition-all duration-150"
          />

          {/* Micro-tendrils anchoring in subterranean topsoil */}
          <path
            d="M 495 180 Q 460 230 430 300 T 400 460"
            stroke="url(#rootBarkGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="1000"
            strokeDashoffset={strokeDashoffset * 1.3}
            opacity={0.7}
          />
          <path
            d="M 505 210 Q 540 260 570 330 T 600 460"
            stroke="url(#rootBarkGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="1000"
            strokeDashoffset={strokeDashoffset * 1.3}
            opacity={0.7}
          />
        </svg>

        {/* Subterranean Roots Branching Toward Counseling Pathways */}
        <div
          className="absolute bottom-3 inset-x-0 flex justify-between max-w-4xl mx-auto px-6 text-[11px] sm:text-xs text-zinc-500 font-mono tracking-wider uppercase transition-opacity duration-300 pointer-events-none"
          style={{ opacity: scrollProgress > 0.5 ? 0.85 : 0 }}
        >
          <div className="flex items-center gap-1.5 text-emerald-400/80">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Individual Pathway</span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-400/80">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span>Marriage & Couples</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-400/80">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Group Pathway</span>
          </div>
        </div>
      </div>
    </div>
  );
};
