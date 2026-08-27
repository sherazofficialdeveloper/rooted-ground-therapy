import React from 'react';
import { ABOUT_CONTENT, CorePillar } from '../../config/aboutContent';
import { Sparkles, Quote, Shield, Compass, Sprout } from 'lucide-react';

interface CounselingApproachProps {
  isVisible: boolean;
  prefersReducedMotion?: boolean;
}

export const CounselingApproach: React.FC<CounselingApproachProps> = ({
  isVisible,
  prefersReducedMotion = false,
}) => {
  const { approach } = ABOUT_CONTENT;

  const getPillarIcon = (id: string) => {
    switch (id) {
      case 'empathy':
        return <Compass className="w-4 h-4 text-emerald-400" />;
      case 'safety':
        return <Shield className="w-4 h-4 text-emerald-400" />;
      case 'growth':
        return <Sprout className="w-4 h-4 text-emerald-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div
      className={`space-y-4 pt-4 transition-all duration-700 delay-400 ${
        isVisible || prefersReducedMotion
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-6'
      }`}
    >
      {/* Featured Philosophy Quote Card */}
      <div className="relative p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0c1611] via-[#08100c] to-[#0d140f] border border-emerald-900/60 shadow-lg text-zinc-200">
        <Quote className="absolute top-4 right-4 w-7 h-7 text-emerald-900/50 pointer-events-none" />

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/70 border border-emerald-800/40 text-[10px] font-mono uppercase tracking-widest text-emerald-400 mb-3">
          <Sparkles className="w-3 h-3" />
          <span>{approach.badge}</span>
        </div>

        <blockquote className="font-serif text-base sm:text-lg italic text-zinc-100 leading-relaxed">
          &ldquo;{approach.quote}&rdquo;
        </blockquote>

        <p className="text-xs sm:text-sm text-zinc-400 mt-3 leading-relaxed">
          {approach.body}
        </p>

        {/* Core Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 mt-4 border-t border-emerald-950/70">
          {approach.pillars.map((pillar: CorePillar) => (
            <div key={pillar.id} className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                {getPillarIcon(pillar.id)}
                <span>{pillar.title}</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-normal">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
