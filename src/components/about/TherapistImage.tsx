import React from 'react';
import therapistPortrait from '../../assets/images/therapist_portrait_1787834023390.jpg';
import { ShieldCheck, Video, HeartHandshake } from 'lucide-react';
import { ABOUT_CONTENT } from '../../config/aboutContent';

interface TherapistImageProps {
  isVisible: boolean;
  prefersReducedMotion?: boolean;
}

export const TherapistImage: React.FC<TherapistImageProps> = ({
  isVisible,
  prefersReducedMotion = false,
}) => {
  const { therapist } = ABOUT_CONTENT;

  return (
    <div
      className={`relative w-full max-w-md mx-auto lg:max-w-none transition-all duration-1000 ${
        isVisible || prefersReducedMotion
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Background Soft Organic Glow */}
      <div
        className="absolute -inset-4 bg-radial from-emerald-950/30 via-[#0a1811]/15 to-transparent rounded-3xl blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Organic Frame Container */}
      <div className="relative rounded-3xl p-2 sm:p-2.5 bg-gradient-to-b from-[#1c2e24] via-[#0d1612] to-[#140e0b] border border-emerald-900/60 shadow-2xl shadow-black/90 group">
        {/* Subdued Wood/Bark Texture Accent Rim */}
        <div className="relative rounded-2xl overflow-hidden bg-[#070c09] aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5]">
          {/* Main Portrait Image */}
          <img
            src={therapistPortrait}
            alt={`Professional portrait of ${therapist.name}, ${therapist.title}`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center filter brightness-95 contrast-105 group-hover:scale-[1.02] transition-transform duration-700 ease-out"
          />

          {/* Cinematic Vignette & Atmospheric Shadows */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#060a08] via-transparent to-transparent opacity-80"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#060a08]/40 via-transparent to-[#060a08]/30 pointer-events-none"
            aria-hidden="true"
          />

          {/* Corner Natural Leaf / Growth Accent */}
          <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-[#070d0a]/85 backdrop-blur-md border border-emerald-800/50 flex items-center gap-1.5 text-[11px] text-emerald-300 font-mono shadow-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Telehealth Licensed</span>
          </div>

          {/* Bottom In-Frame Bio Badge */}
          <div className="absolute bottom-3 inset-x-3 p-3.5 rounded-xl bg-[#060b08]/90 backdrop-blur-md border border-zinc-800/80 text-zinc-200 space-y-1 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="font-serif text-base font-bold text-white tracking-wide">
                {therapist.name}
              </span>
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-[11px] text-emerald-300/90 font-medium">
              {therapist.title}
            </p>
            <p className="text-[10px] text-zinc-400 flex items-center gap-1 pt-0.5">
              <Video className="w-3 h-3 text-zinc-400" />
              <span>{therapist.locationNote}</span>
            </p>
          </div>
        </div>

        {/* Decorative Root Tendril Framing the Bottom Left Corner */}
        <div
          className="absolute -bottom-3 -left-3 w-16 h-16 rounded-full border-l-2 border-b-2 border-emerald-800/40 pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Trust Quote Micro-Callout below Image */}
      <div className="mt-4 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#09110d]/60 border border-emerald-950/70 text-xs text-zinc-400">
        <HeartHandshake className="w-4 h-4 text-emerald-400 shrink-0" />
        <span className="text-[11px] sm:text-xs">
          Committed to a trauma-informed, collaborative, and non-judgmental space.
        </span>
      </div>
    </div>
  );
};
