import React from 'react';
import { TherapyService } from '../types';
import { ArrowRight, Sparkles, User, Users, HeartHandshake, Shield } from 'lucide-react';

interface ServicesSectionProps {
  services: TherapyService[];
  activeServiceIndex: number | null;
  onHoverService: (index: number | null) => void;
  onSelectService: (service: TherapyService) => void;
  onBookDirect: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  activeServiceIndex,
  onHoverService,
  onSelectService,
  onBookDirect
}) => {
  const getIcon = (category: string) => {
    switch (category) {
      case 'individual':
        return <User className="w-5 h-5 text-emerald-400" />;
      case 'couples':
        return <HeartHandshake className="w-5 h-5 text-red-400" />;
      case 'group':
        return <Users className="w-5 h-5 text-emerald-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section 
      id="services-strata-section"
      className="relative bg-[#070a08] pt-2 pb-20 px-4 sm:px-6 lg:px-8 border-t border-zinc-900"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-950/20 via-black to-black pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 mb-4">
            <Shield className="w-3.5 h-3.5" />
            Specialized Telehealth Care
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
            Where Deep Roots Feed Healing
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
            Every clinical pathway is grounded in evidence-based neuroscience, somatic attachment frameworks, and compassionate online care tailored directly to your life.
          </p>
        </div>

        {/* 3 Main Services Grid Matching the Client Screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, idx) => {
            const isHovered = activeServiceIndex === idx;

            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                onMouseEnter={() => onHoverService(idx)}
                onMouseLeave={() => onHoverService(null)}
                className={`group relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl transition-all duration-500 bg-[#0c120f] border text-center ${
                  isHovered
                    ? 'border-red-600/80 shadow-2xl shadow-red-950/40 -translate-y-2'
                    : 'border-emerald-950/80 hover:border-emerald-700/60 shadow-lg shadow-black/60'
                }`}
              >
                {/* Glowing Root Tap Anchor Node */}
                <div 
                  className={`absolute -top-3.5 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-500 border ${
                    isHovered
                      ? 'bg-red-600 border-red-400 scale-110 shadow-lg shadow-red-600/60'
                      : 'bg-[#0f241d] border-emerald-700 text-emerald-400'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                </div>

                <div>
                  {/* Top Icon & Tag */}
                  <div className="flex items-center justify-center gap-2 mb-4 pt-2">
                    <div className="p-2 rounded-xl bg-black/60 border border-zinc-800">
                      {getIcon(service.category)}
                    </div>
                  </div>

                  {/* Main Title - Matches Screenshot Exactly */}
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight mb-3">
                    {service.title}
                  </h3>

                  {/* Screenshot Tagline - Matches Screenshot Exactly */}
                  <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed mb-6 px-1">
                    {service.screenshotTagline}
                  </p>

                  {/* Modalities Preview Chips */}
                  <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8">
                    {service.modalities.slice(0, 3).map((mod, mIdx) => (
                      <span
                        key={mIdx}
                        className="text-[11px] px-2 py-0.5 rounded bg-black/50 text-emerald-400/90 border border-emerald-950 font-mono"
                      >
                        {mod.split('(')[0].trim()}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Buttons - Red Accent Style Matching Client Reference */}
                <div className="space-y-2.5 pt-4 border-t border-zinc-900/80">
                  <button
                    id={`learn-more-${service.id}-btn`}
                    onClick={() => onSelectService(service)}
                    className="w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-500 active:bg-red-700 transition-all duration-300 shadow-md shadow-red-950/40 flex items-center justify-center gap-2 cursor-pointer group/btn"
                  >
                    <span>Explore {service.title}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>

                  <button
                    id={`quick-book-${service.id}-btn`}
                    onClick={() => onBookDirect(service.id)}
                    className="w-full py-2 px-3 text-xs font-medium text-zinc-400 hover:text-emerald-300 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Check Calendar Availability</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rooted Philosophy Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#0d1612] via-[#101c16] to-[#0d1612] border border-emerald-900/40 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <h4 className="text-lg sm:text-xl font-serif font-bold text-white mb-1.5">
              Not sure which root branch to explore?
            </h4>
            <p className="text-xs sm:text-sm text-zinc-400">
              Take our gentle 60-second assessment or schedule a complimentary 15-minute phone consultation with our licensed team.
            </p>
          </div>
          <a
            href="#root-assessment-section"
            className="shrink-0 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-emerald-300 hover:text-white bg-emerald-950 hover:bg-emerald-900 border border-emerald-700/50 transition-all"
          >
            Take 60-Sec Quiz &rarr;
          </a>
        </div>
      </div>
    </section>
  );
};
