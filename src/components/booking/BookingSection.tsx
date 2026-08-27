import React, { useState, useEffect, useRef } from 'react';
import { SITE_CONFIG } from '../../config/siteContent';
import { SectionHeader } from '../common/SectionHeader';
import { BookingRootVisual } from './BookingRootVisual';
import { Calendar, Clock, CheckCircle2, Shield, ArrowRight, ExternalLink } from 'lucide-react';

interface BookingSectionProps {
  onOpenBookingModal: (preselectedService?: string) => void;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ onOpenBookingModal }) => {
  const [selectedPathway, setSelectedPathway] = useState<string>('individual');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Track scroll progress through booking section
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!section) return;
          const rect = section.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          const totalDistance = rect.height + windowHeight;
          const progress = Math.min(
            Math.max((windowHeight - rect.top) / totalDistance, 0),
            1
          );
          setScrollProgress(progress);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="book-session"
      className="relative bg-[#111713] py-24 sm:py-32 overflow-hidden border-y border-white/[0.04]"
      aria-label="Schedule an Online Counseling Session"
    >
      {/* Scroll-Driven Organic Root Connection (Visually leads into booking card) */}
      <BookingRootVisual
        scrollProgress={scrollProgress}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Organic Root Environmental Lighting */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#183D2B]/25 rounded-full blur-3xl pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 relative z-10 space-y-16">
        {/* Section Header */}
        <SectionHeader
          eyebrow={SITE_CONFIG.bookingSection.eyebrow}
          heading={SITE_CONFIG.bookingSection.heading}
          supportingText={SITE_CONFIG.bookingSection.supportingText}
          alignment="center"
        />

        {/* Booking Card Canvas */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-[#0A0A0A] border border-[#476B52]/40 p-8 sm:p-12 shadow-2xl space-y-10">
          {/* 1. Select Pathway Tabs */}
          <div className="space-y-3">
            <label className="font-mono text-xs uppercase tracking-widest text-[#476B52] font-semibold block">
              Step 1: Select Your Counseling Service
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(SITE_CONFIG?.services || []).map((svc) => {
                const isSelected = selectedPathway === svc.id;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setSelectedPathway(svc.id)}
                    className={`p-4 rounded-xl text-left border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#183D2B]/60 border-[#476B52] shadow-md shadow-[#183D2B]/40'
                        : 'bg-[#111713] border-white/[0.06] hover:border-white/[0.15]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#476B52]">
                        {svc.number}
                      </span>
                      {isSelected && (
                        <CheckCircle2 className="w-4 h-4 text-[#476B52]" />
                      )}
                    </div>
                    <div className="font-serif text-lg font-bold text-[#F4F1EA] mt-1">
                      {svc.type}
                    </div>
                    <div className="text-[11px] text-[#B8B8B0] mt-0.5">
                      {svc.level}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Pathway Highlights & Duration */}
          <div className="p-6 rounded-2xl bg-[#111713] border border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="text-xs font-mono text-[#476B52] uppercase tracking-wider">
                Selected Session Format
              </span>
              <div className="font-serif text-xl font-bold text-[#F4F1EA]">
                {SITE_CONFIG.services.find((s) => s.id === selectedPathway)?.title}
              </div>
              <p className="text-xs text-[#B8B8B0] max-w-md">
                {SITE_CONFIG.services.find((s) => s.id === selectedPathway)?.shortDescription}
              </p>
            </div>

            <div className="flex items-center gap-6 shrink-0 text-xs text-[#B8B8B0]">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#476B52]" />
                <span>50–60 Min Video Session</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#476B52]" />
                <span>100% Confidential</span>
              </div>
            </div>
          </div>

          {/* 3. Action Buttons: Direct Booking Portal or External Link */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/[0.06]">
            <div className="text-xs text-[#B8B8B0] text-center sm:text-left">
              <span className="font-medium text-[#F4F1EA]">Flexible Scheduling</span>
              <span className="block text-[#B8B8B0]/70">
                {SITE_CONFIG.bookingSection.subtext}
              </span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onOpenBookingModal(selectedPathway)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#8F2D2D] hover:bg-[#a63434] text-[#F4F1EA] text-sm sm:text-base font-semibold tracking-wider transition-all duration-200 shadow-xl shadow-black/50 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>{SITE_CONFIG.bookingSection.ctaButton}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={SITE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:inline-flex items-center gap-1.5 px-4 py-4 rounded-xl bg-[#111713] hover:bg-white/[0.06] border border-white/[0.08] text-xs font-semibold text-[#B8B8B0] hover:text-[#F4F1EA] transition-colors"
                title="Open external scheduling calendar"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Direct Link</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
