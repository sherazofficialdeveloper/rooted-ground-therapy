import React from 'react';
import { ServiceItem } from '../../config/siteContent';
import { ArrowRight, User, Users, HeartHandshake } from 'lucide-react';

interface ServiceCardProps {
  service: ServiceItem;
  onSelectService: (serviceId: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onSelectService,
}) => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'individual':
        return <User className="w-5 h-5 text-[#476B52]" />;
      case 'couples':
        return <HeartHandshake className="w-5 h-5 text-[#476B52]" />;
      case 'group':
        return <Users className="w-5 h-5 text-[#476B52]" />;
      default:
        return <User className="w-5 h-5 text-[#476B52]" />;
    }
  };

  // Organic Root SVG paths customized per service level
  const renderRootSvg = (variant: string) => {
    if (variant === 'compact') {
      // Single deep taproot
      return (
        <svg
          viewBox="0 0 200 60"
          className="w-full h-12 text-[#476B52]/30 group-hover:text-[#476B52]/60 transition-colors duration-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="M 100 0 C 100 20, 95 35, 100 60" />
          <path d="M 98 22 C 85 30, 70 42, 60 55" strokeWidth="1" />
          <path d="M 102 28 C 115 36, 125 45, 140 55" strokeWidth="1" />
        </svg>
      );
    }
    if (variant === 'intertwined') {
      // Two intertwined roots
      return (
        <svg
          viewBox="0 0 200 60"
          className="w-full h-12 text-[#476B52]/30 group-hover:text-[#476B52]/60 transition-colors duration-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="M 80 0 C 80 18, 115 30, 95 60" />
          <path d="M 120 0 C 120 18, 85 30, 105 60" />
          <path d="M 92 32 C 75 42, 55 48, 40 55" strokeWidth="1" />
          <path d="M 108 34 C 125 42, 145 48, 160 55" strokeWidth="1" />
        </svg>
      );
    }
    // Expansive community roots
    return (
      <svg
        viewBox="0 0 200 60"
        className="w-full h-12 text-[#476B52]/30 group-hover:text-[#476B52]/60 transition-colors duration-500"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <path d="M 100 0 C 100 15, 60 30, 30 60" />
        <path d="M 100 0 C 100 20, 100 40, 100 60" />
        <path d="M 100 0 C 100 15, 140 30, 170 60" />
        <path d="M 75 25 C 50 35, 30 45, 10 55" strokeWidth="1" />
        <path d="M 125 25 C 150 35, 170 45, 190 55" strokeWidth="1" />
      </svg>
    );
  };

  return (
    <div
      className="group relative rounded-2xl bg-[#111713] border border-white/[0.08] hover:border-[#476B52]/60 p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#183D2B]/30"
    >
      {/* Top Bar: 01/02/03 Number, Level badge, Icon */}
      <div>
        <div className="flex items-center justify-between pb-6 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xl font-bold text-[#476B52] group-hover:text-[#F4F1EA] transition-colors">
              {service.number}
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-[#183D2B]/40 text-[#476B52] border border-[#476B52]/30">
              {service.level}
            </span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-[#0A0A0A] border border-white/[0.06] flex items-center justify-center group-hover:border-[#476B52]/50 transition-colors">
            {getIcon(service.id)}
          </div>
        </div>

        {/* Title and Short Description */}
        <div className="pt-6 space-y-3">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#476B52] block">
            {service.type}
          </span>
          <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#F4F1EA] group-hover:text-white transition-colors leading-snug">
            {service.title}
          </h3>
          <p className="text-sm text-[#B8B8B0] font-sans leading-relaxed">
            {service.shortDescription}
          </p>
        </div>

        {/* Detailed Paragraph */}
        <p className="text-xs text-[#B8B8B0]/80 font-sans leading-relaxed pt-3">
          {service.longDescription}
        </p>

        {/* Focus Tags / Pills */}
        <div className="pt-6 flex flex-wrap gap-1.5">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#0A0A0A] border border-white/[0.04] text-[#B8B8B0]/90"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Area: Root Graphic & CTA Button */}
      <div className="pt-8 space-y-4">
        {/* Subtle Root Visualization */}
        <div className="overflow-hidden opacity-75 group-hover:opacity-100 transition-opacity">
          {renderRootSvg(service.rootVariant)}
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={() => onSelectService(service.id)}
          className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#0A0A0A] group-hover:bg-[#183D2B] border border-white/[0.06] group-hover:border-[#476B52]/60 text-xs font-semibold text-[#F4F1EA] tracking-wider transition-all duration-200 cursor-pointer"
        >
          <span>{service.ctaText}</span>
          <ArrowRight className="w-4 h-4 text-[#476B52] group-hover:text-[#F4F1EA] group-hover:translate-x-1 transition-all" />
        </button>
      </div>
    </div>
  );
};
