import React, { useEffect, useRef, useState } from 'react';
import soilImg from '../assets/images/soil_strata_roots_1787834003521.jpg';

interface RootScrollCanvasProps {
  activeServiceIndex: number | null;
  onHoverService: (index: number | null) => void;
  scrollProgress: number; // 0 to 1
}

interface RootNode {
  x: number;
  y: number;
  thickness: number;
  branches: RootBranch[];
}

interface RootBranch {
  points: { x: number; y: number; r: number }[];
  targetServiceIndex?: number;
  subBranches?: { points: { x: number; y: number; r: number }[] }[];
}

export const RootScrollCanvas: React.FC<RootScrollCanvasProps> = ({
  activeServiceIndex,
  onHoverService,
  scrollProgress
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [depthMeter, setDepthMeter] = useState<number>(0);

  useEffect(() => {
    // calculate depth in meters based on scroll
    const calculatedDepth = Math.round(scrollProgress * 25);
    setDepthMeter(calculatedDepth);
  }, [scrollProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resizeCanvas = () => {
      if (!canvas || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Generate root tree structure targeting the 3 service anchors (approx 20%, 50%, 80% width)
    const renderRoots = () => {
      if (!canvas || !containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;

      ctx.clearRect(0, 0, width, height);

      time += 0.02;

      // Effective growth progress linked to scroll (with minimum base visibility and smooth ramp)
      const growth = Math.min(Math.max((scrollProgress - 0.05) * 1.5, 0.25), 1.0);

      // Target X coordinates for the 3 services
      const targets = [
        { x: width * 0.22, y: height * 0.95, id: 0, name: 'Individual' },
        { x: width * 0.50, y: height * 0.95, id: 1, name: 'Couples' },
        { x: width * 0.78, y: height * 0.95, id: 2, name: 'Group' }
      ];

      // Draw Main Trunk Base (Origin at top center)
      const originX = width * 0.5;
      const originY = 0;

      // Soil strata ambient glow
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, 'rgba(10, 14, 12, 0.2)');
      bgGrad.addColorStop(0.3, 'rgba(40, 18, 12, 0.15)');
      bgGrad.addColorStop(0.7, 'rgba(18, 26, 20, 0.25)');
      bgGrad.addColorStop(1, 'rgba(6, 8, 7, 0.85)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Function to draw organic textured root stroke with multi-layered bark rendering
      const drawOrganicRoot = (
        startX: number,
        startY: number,
        targetX: number,
        targetY: number,
        control1X: number,
        control1Y: number,
        control2X: number,
        control2Y: number,
        maxThickness: number,
        serviceIdx: number,
        subBranchesCount: number = 4
      ) => {
        const isHighlighted = activeServiceIndex === serviceIdx;

        // Number of discrete segments along the bezier curve
        const segments = 45;
        const pts: { x: number; y: number; r: number }[] = [];

        // Max visible segment based on growth
        const currentLimit = Math.floor(segments * growth);

        for (let i = 0; i <= currentLimit; i++) {
          const t = i / segments;
          const u = 1 - t;
          const tt = t * t;
          const uu = u * u;
          const uuu = uu * u;
          const ttt = tt * t;

          // Natural organic waviness (sine micro-perturbations)
          const waveX = Math.sin(t * 12 + serviceIdx * 2 + time * 0.5) * (8 * (1 - t * 0.5));
          const waveY = Math.cos(t * 8 + serviceIdx) * 3;

          let px = uuu * startX + 3 * uu * t * control1X + 3 * u * tt * control2X + ttt * targetX + waveX;
          let py = uuu * startY + 3 * uu * t * control1Y + 3 * u * tt * control2Y + ttt * targetY + waveY;

          // Radius tapers from trunk base to root tip
          const r = Math.max(maxThickness * (1 - t * 0.85) * (1 - (i / segments) * 0.2), 1.5);
          pts.push({ x: px, y: py, r });
        }

        if (pts.length < 2) return;

        // 1. Draw outer bark shadow / soil displacement
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.strokeStyle = isHighlighted ? 'rgba(220, 38, 38, 0.4)' : 'rgba(0, 0, 0, 0.7)';
        ctx.lineWidth = maxThickness * 1.6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.shadowColor = isHighlighted ? '#dc2626' : '#059669';
        ctx.shadowBlur = isHighlighted ? 24 : (activeServiceIndex === null ? 8 : 2);
        ctx.stroke();
        ctx.shadowBlur = 0;

        // 2. Draw woody root core (deep earthy bark tones)
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
        const barkGrad = ctx.createLinearGradient(startX, startY, targetX, targetY);
        if (isHighlighted) {
          barkGrad.addColorStop(0, '#7f1d1d');
          barkGrad.addColorStop(0.5, '#dc2626');
          barkGrad.addColorStop(1, '#ef4444');
        } else {
          barkGrad.addColorStop(0, '#2d1e16');
          barkGrad.addColorStop(0.4, '#4a3324');
          barkGrad.addColorStop(0.8, '#2a3d2e');
          barkGrad.addColorStop(1, '#1b4d3e');
        }
        ctx.strokeStyle = barkGrad;
        ctx.lineWidth = maxThickness * 0.9;
        ctx.stroke();

        // 3. Draw inner bio-luminescent pulse / life vein
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
        const pulsePos = (time * 0.8 + serviceIdx * 0.33) % 1;
        const pulseGrad = ctx.createLinearGradient(startX, startY, targetX, targetY);
        
        if (isHighlighted) {
          pulseGrad.addColorStop(Math.max(0, pulsePos - 0.2), 'rgba(239, 68, 68, 0.2)');
          pulseGrad.addColorStop(pulsePos, 'rgba(254, 202, 202, 0.95)');
          pulseGrad.addColorStop(Math.min(1, pulsePos + 0.2), 'rgba(239, 68, 68, 0.2)');
        } else {
          pulseGrad.addColorStop(Math.max(0, pulsePos - 0.15), 'rgba(16, 185, 129, 0.1)');
          pulseGrad.addColorStop(pulsePos, 'rgba(52, 211, 153, 0.85)');
          pulseGrad.addColorStop(Math.min(1, pulsePos + 0.15), 'rgba(16, 185, 129, 0.1)');
        }
        ctx.strokeStyle = pulseGrad;
        ctx.lineWidth = Math.max(maxThickness * 0.35, 2);
        ctx.stroke();

        // 4. Draw detailed lateral sub-root fibers
        if (pts.length > 8) {
          for (let s = 0; s < subBranchesCount; s++) {
            const anchorIdx = Math.floor(pts.length * (0.2 + s * 0.18));
            if (!pts[anchorIdx]) continue;
            const p = pts[anchorIdx];
            const angle = (s % 2 === 0 ? 1 : -1) * (0.6 + Math.sin(time + s) * 0.1);
            const subLen = 35 + s * 12;

            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            const midX = p.x + Math.sin(angle) * subLen * 0.6;
            const midY = p.y + Math.cos(angle) * subLen * 0.5 + 10;
            const endX = p.x + Math.sin(angle) * subLen + Math.sin(time * 2 + s) * 5;
            const endY = p.y + Math.cos(angle) * subLen + 20;

            ctx.quadraticCurveTo(midX, midY, endX, endY);
            ctx.strokeStyle = isHighlighted ? 'rgba(239, 68, 68, 0.6)' : 'rgba(74, 122, 94, 0.45)';
            ctx.lineWidth = Math.max(1.2, maxThickness * 0.15);
            ctx.stroke();
          }
        }

        // 5. Draw glowing anchor node at the bottom reaching the service card
        if (pts.length >= segments * 0.9) {
          const tip = pts[pts.length - 1];
          ctx.beginPath();
          ctx.arc(tip.x, tip.y, isHighlighted ? 9 : 5.5, 0, Math.PI * 2);
          ctx.fillStyle = isHighlighted ? '#ef4444' : '#10b981';
          ctx.shadowColor = isHighlighted ? '#dc2626' : '#34d399';
          ctx.shadowBlur = isHighlighted ? 20 : 10;
          ctx.fill();
          ctx.shadowBlur = 0;

          // Radiating pulse ring
          ctx.beginPath();
          const ringR = ((time * 20 + serviceIdx * 8) % 24) + 6;
          const alpha = 1 - (ringR - 6) / 24;
          ctx.arc(tip.x, tip.y, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = isHighlighted ? `rgba(239, 68, 68, ${alpha})` : `rgba(16, 185, 129, ${alpha})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      };

      // Draw Main Anchor Root 1 -> Individual Therapy (Left)
      drawOrganicRoot(
        originX - 18,
        originY,
        targets[0].x,
        targets[0].y,
        originX - width * 0.15,
        height * 0.35,
        targets[0].x + width * 0.06,
        height * 0.65,
        18,
        0,
        5
      );

      // Draw Main Anchor Root 2 -> Couples & Marriage Therapy (Center Taproot)
      drawOrganicRoot(
        originX,
        originY,
        targets[1].x,
        targets[1].y,
        originX + (Math.sin(time) * 15),
        height * 0.3,
        targets[1].x - (Math.cos(time) * 12),
        height * 0.65,
        22,
        1,
        6
      );

      // Draw Main Anchor Root 3 -> Group Therapy (Right)
      drawOrganicRoot(
        originX + 18,
        originY,
        targets[2].x,
        targets[2].y,
        originX + width * 0.15,
        height * 0.35,
        targets[2].x - width * 0.06,
        height * 0.65,
        18,
        2,
        5
      );

      // Draw secondary entwined lateral roots for realistic deep-soil interconnectedness
      const drawInterlacedMycelium = () => {
        ctx.beginPath();
        const startX = targets[0].x + 40;
        const startY = height * 0.55;
        const endX = targets[2].x - 40;
        const endY = height * 0.58;

        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(
          targets[1].x - 30,
          height * 0.62 + Math.sin(time) * 8,
          targets[1].x + 30,
          height * 0.52 + Math.cos(time) * 8,
          endX,
          endY
        );
        ctx.strokeStyle = 'rgba(74, 122, 94, 0.35)';
        ctx.lineWidth = 2;
        ctx.stroke();
      };
      drawInterlacedMycelium();

      // Floating bio-particles (mycelial spore glow)
      for (let p = 0; p < 24; p++) {
        const px = ((p * 79 + time * 15) % width);
        const py = ((p * 113 + time * 8) % height);
        const pRadius = 1.2 + Math.sin(time + p) * 0.8;
        ctx.beginPath();
        ctx.arc(px, py, Math.max(0.5, pRadius), 0, Math.PI * 2);
        ctx.fillStyle = (p % 3 === 0) 
          ? 'rgba(239, 68, 68, 0.45)' 
          : 'rgba(52, 211, 153, 0.5)';
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(renderRoots);
    };

    renderRoots();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [scrollProgress, activeServiceIndex]);

  return (
    <div 
      id="root-growth-system-container" 
      ref={containerRef}
      className="relative w-full overflow-hidden select-none"
      style={{ minHeight: '480px', height: '62vh', maxHeight: '680px' }}
    >
      {/* Hyper-realistic geological soil strata background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-65 transition-opacity duration-700 pointer-events-none"
        style={{ 
          backgroundImage: `url(${soilImg})`,
          filter: 'contrast(1.15) brightness(0.75)'
        }}
      />

      {/* Atmospheric Soil Strata Overlay Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070a08] via-transparent to-[#080c09] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#070a08]/90 via-transparent to-[#070a08]/90 pointer-events-none" />

      {/* Subterranean Geological Strata Badges */}
      <div className="absolute left-4 sm:left-8 top-6 z-20 flex flex-col gap-2 pointer-events-none text-xs font-mono">
        <div className="flex items-center gap-2 text-emerald-400/80 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-emerald-900/50">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>DEPTH: -{depthMeter}m Subsurface</span>
        </div>
        <div className="text-zinc-500 text-[11px] hidden sm:block">
          Strata: Humus &rarr; Mineral Clay &rarr; Mycelial Web
        </div>
      </div>

      {/* Interactive Root Growth Canvas */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full z-10 block"
      />

      {/* Subterranean Service Root Connectors Labeling */}
      <div className="absolute bottom-3 inset-x-0 z-20 px-4 sm:px-12 grid grid-cols-3 gap-2 sm:gap-6 text-center pointer-events-none">
        <div className={`transition-all duration-500 ${activeServiceIndex === 0 ? 'scale-105 opacity-100' : 'opacity-70'}`}>
          <span className="inline-block text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-emerald-400 bg-black/70 px-2.5 py-0.5 rounded border border-emerald-800/40">
            &darr; Root 01: Internal Landscape
          </span>
        </div>
        <div className={`transition-all duration-500 ${activeServiceIndex === 1 ? 'scale-105 opacity-100' : 'opacity-70'}`}>
          <span className="inline-block text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-red-400 bg-black/70 px-2.5 py-0.5 rounded border border-red-800/40">
            &darr; Root 02: Intertwined Base
          </span>
        </div>
        <div className={`transition-all duration-500 ${activeServiceIndex === 2 ? 'scale-105 opacity-100' : 'opacity-70'}`}>
          <span className="inline-block text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-emerald-400 bg-black/70 px-2.5 py-0.5 rounded border border-emerald-800/40">
            &darr; Root 03: Collective Ecosystem
          </span>
        </div>
      </div>
    </div>
  );
};
