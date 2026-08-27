import React, { useState, useEffect, useRef } from 'react';
import { RootDecoration } from './RootDecoration';
import { TherapistImage } from './TherapistImage';
import { TherapistBio } from './TherapistBio';

interface AboutTherapistProps {
  onExploreServices?: () => void;
}

export const AboutTherapist: React.FC<AboutTherapistProps> = ({ onExploreServices }) => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Trigger visibility when section enters viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    // Scroll progress tracker across Section 2 for progressive root growth
    const handleScroll = () => {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // When section top hits viewport bottom -> 0
      // When section bottom hits viewport top -> 1
      const totalDistance = rect.height + windowHeight;
      const currentProgress = (windowHeight - rect.top) / totalDistance;

      setScrollProgress(Math.min(Math.max(currentProgress, 0), 1));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-therapist-heading"
      className="relative min-h-[100vh] lg:min-h-[115vh] bg-[#050806] text-zinc-100 py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden flex flex-col justify-center"
    >
      {/* 1. Subtle Environmental Gradient & Soft Atmospheric Soil Glow */}
      <div
        className="absolute inset-0 bg-radial from-[#0c1812]/40 via-[#060b08] to-[#040605] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-[#050806] via-[#070d0a]/60 to-transparent pointer-events-none z-10"
        aria-hidden="true"
      />

      {/* 2. Visual Root Continuator SVG: Flows directly from Hero roots through Section 2 */}
      <RootDecoration
        scrollProgress={scrollProgress}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* 3. Main Content Container: Asymmetrical 2-Column Desktop Grid / Clean Mobile Stack */}
      <div className="relative max-w-7xl mx-auto w-full z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Authentic Portrait with Organic Bark Frame (Spans 5 cols on lg) */}
          <div className="lg:col-span-5 flex justify-center lg:sticky lg:top-32">
            <TherapistImage
              isVisible={isVisible}
              prefersReducedMotion={prefersReducedMotion}
            />
          </div>

          {/* Right Column: Narrative Story, Credentials, Philosophy, & Pathways CTA (Spans 7 cols on lg) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <TherapistBio
              isVisible={isVisible}
              prefersReducedMotion={prefersReducedMotion}
              onExploreServices={onExploreServices}
            />
          </div>
        </div>
      </div>

      {/* 4. Bottom Root Exit Point (Signaling connection to upcoming Services section) */}
      <div className="relative max-w-7xl mx-auto w-full pt-16 mt-8 border-t border-emerald-950/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 z-20">
        <div className="flex items-center gap-2 font-mono uppercase tracking-widest text-[11px] text-emerald-400/80">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Roots extending toward Individual, Couples & Group therapy paths</span>
        </div>
        <div className="text-[11px] text-zinc-500">
          Rooted Ground Psychotherapy • Licensed & Verified
        </div>
      </div>
    </section>
  );
};
