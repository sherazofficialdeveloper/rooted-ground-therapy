import React, { useState, useEffect, useRef } from 'react';
import { HeroContent } from './HeroContent';
import { HeroTree } from './HeroTree';
import { HeroRoots } from './HeroRoots';
import { ScrollIndicator } from './ScrollIndicator';
import { BookingModal } from './BookingModal';

interface HeroProps {
  onExploreCounseling?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreCounseling }) => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (heroRef.current) {
            const rect = heroRef.current.getBoundingClientRect();
            const heroHeight = heroRef.current.offsetHeight;
            const scrollDistance = -rect.top;
            const totalScrollable = heroHeight - window.innerHeight;

            if (totalScrollable > 0) {
              const progress = Math.min(
                Math.max(scrollDistance / totalScrollable, 0),
                1
              );
              setScrollProgress(progress);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial measure

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleScrollToRoots = () => {
    if (onExploreCounseling) {
      onExploreCounseling();
      return;
    }
    const rootsEl = document.getElementById('roots-of-resilience') || document.getElementById('services');
    if (rootsEl) {
      rootsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero-section"
      aria-label="Rooted Ground Therapy Hero Experience"
      className="relative min-h-[115vh] lg:min-h-[130vh] bg-[#050806] text-zinc-100 overflow-x-hidden flex flex-col justify-between"
    >
      {/* 1. Subtle Environmental Background Layers */}
      <div
        className="absolute inset-0 bg-radial from-[#09150e]/40 via-[#060a08] to-[#040605] pointer-events-none"
        aria-hidden="true"
      />
      {/* Atmospheric dark forest mist */}
      <div
        className="absolute top-0 right-0 w-full lg:w-2/3 h-full bg-gradient-to-l from-emerald-950/20 via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* 2. Main Hero Canvas Area (Desktop: Left Content, Right Tree; Mobile: Reflow Stack) */}
      <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-32 pb-8 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* Left Column: Semantic Content, Headlines & CTAs (Spans 6 cols on desktop) */}
          <div className="lg:col-span-6 xl:col-span-6 flex items-center order-1">
            <HeroContent
              scrollProgress={scrollProgress}
              onBookSession={() => setIsBookingOpen(true)}
              onExploreRoots={handleScrollToRoots}
            />
          </div>

          {/* Right Column: Grand Photorealistic Tree with Depth & Canopy (Spans 6 cols on desktop) */}
          <div className="lg:col-span-6 xl:col-span-6 flex items-center justify-center order-2 overflow-visible">
            <HeroTree scrollProgress={scrollProgress} />
          </div>
        </div>
      </div>

      {/* 3. Subterranean Root Growth & Soil Transition Layer */}
      <HeroRoots scrollProgress={scrollProgress} />

      {/* 4. Minimalist Scroll Indicator ("SCROLL TO EXPLORE") */}
      <ScrollIndicator
        scrollProgress={scrollProgress}
        onScrollClick={handleScrollToRoots}
      />

      {/* 5. Integrated Configurable Booking Modal Dialog */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </section>
  );
};
