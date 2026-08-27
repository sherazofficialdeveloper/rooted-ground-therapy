import React, { useRef, useEffect, useState } from 'react';
import { HERO_ASSETS } from '../../config/heroAssets';

interface HeroTreeProps {
  scrollProgress: number;
}

export const HeroTree: React.FC<HeroTreeProps> = ({ scrollProgress }) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Ambient organic dust / mist particles in the canopy light beam
  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth || 600);
    let height = (canvas.height = canvas.offsetHeight || 700);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || 600;
      height = canvas.height = canvas.offsetHeight || 700;
    };

    window.addEventListener('resize', handleResize);

    // Create subtle floating particles (pollen / atmospheric dust motes)
    const particleCount = 28;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.4 + 0.1,
      speedY: Math.random() * -0.25 - 0.05, // slow upward drift
      speedX: (Math.random() - 0.5) * 0.15,
      pulse: Math.random() * Math.PI * 2,
    }));

    let lastTime = performance.now();

    const render = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      // Render subtle motes of forest light
      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.pulse += delta * 0.8;

        // Wrap around boundaries
        if (p.y < 0) p.y = height;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        const currentAlpha = p.alpha * (0.6 + 0.4 * Math.sin(p.pulse));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(167, 243, 208, ${currentAlpha * 0.75})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReducedMotion]);

  // Scroll dynamics calculations
  // Phase 1 (0 to 0.2): slight parallax shift
  // Phase 2 (0.2 to 0.45): camera moves downward, canopy drifts up, slight blur
  // Phase 3 (0.45 to 0.7): trunk & root anchor become dominant
  const treeTranslateY = prefersReducedMotion ? 0 : scrollProgress * -120;
  const treeScale = prefersReducedMotion ? 1 : 1 + scrollProgress * 0.15;
  const canopyBlur = scrollProgress > 0.35 && !prefersReducedMotion
    ? Math.min(6, (scrollProgress - 0.35) * 12)
    : 0;

  return (
    <div
      className="relative w-full h-[380px] sm:h-[500px] lg:h-[680px] flex items-center justify-center pointer-events-none select-none overflow-visible"
      style={{
        transform: `translate3d(0, ${treeTranslateY}px, 0) scale(${treeScale})`,
        transition: 'transform 0.1s ease-out',
      }}
    >
      {/* Background Soft Atmospheric Ambient Glow */}
      <div
        className="absolute inset-0 -top-20 -left-20 -right-20 -bottom-20 pointer-events-none"
        aria-hidden="true"
      >
        <div className="w-full h-full bg-radial from-emerald-950/25 via-[#081510]/15 to-transparent blur-3xl" />
      </div>

      {/* Grand Tree Container with Natural Environmental Lighting Mask */}
      <div className="relative w-full h-full max-w-2xl lg:max-w-3xl flex items-center justify-center">
        {/* Photorealistic Grand Tree Image with Cinematic Lighting & Shadowing */}
        <div
          className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl shadow-black/80 border border-emerald-950/40 transition-[filter] duration-200"
          style={{
            filter: canopyBlur > 0 ? `blur(${canopyBlur}px)` : 'none',
          }}
        >
          <img
            src={HERO_ASSETS.tree.canopyImage}
            alt={HERO_ASSETS.tree.altText}
            loading="eager"
            decoding="async"
            className={`w-full h-full object-cover object-center ${
              !prefersReducedMotion ? 'animate-subtle-sway' : ''
            }`}
          />

          {/* Cinematic Vignette & Edge Blend Overlays */}
          {/* Top subtle vignette */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#070a08] via-transparent to-[#070a08]/70"
            aria-hidden="true"
          />
          {/* Left atmospheric side light overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#070a08] via-transparent to-[#070a08]/80"
            aria-hidden="true"
          />
          {/* Bottom rich soil transition shadow */}
          <div
            className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#070a08] via-[#070a08]/80 to-transparent"
            aria-hidden="true"
          />

          {/* Ambient Sunlight Ray Reflection (Subtle Emerald/Warm rim light) */}
          <div
            className="absolute top-0 left-1/4 w-1/2 h-full bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent pointer-events-none rotate-12 blur-2xl"
            aria-hidden="true"
          />
        </div>

        {/* Ambient Floating Dust Mote Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
          aria-hidden="true"
        />

        {/* Trunk Ground Anchor Connection Glow */}
        <div
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-t from-[#070a08] via-[#0b140f]/60 to-transparent blur-xl pointer-events-none"
          aria-hidden="true"
        />
      </div>
    </div>
  );
};
