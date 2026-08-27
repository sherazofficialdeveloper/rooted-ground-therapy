import React, { useState, useEffect, useRef } from 'react';
import { RESILIENCE_CONTENT } from '../../config/resilienceContent';
import { ResilienceIntro } from './ResilienceIntro';
import { RootSystemVisual } from './RootSystemVisual';
import { RootConnectedCard } from './RootConnectedCard';

interface ResilienceSectionProps {
  onExploreService?: (serviceId: string) => void;
}

export const ResilienceSection: React.FC<ResilienceSectionProps> = ({
  onExploreService,
}) => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isIntroVisible, setIsIntroVisible] = useState<boolean>(false);
  const [revealedCards, setRevealedCards] = useState<boolean[]>([false, false, false]);
  const [hoveredService, setHoveredService] = useState<'individual' | 'couples' | 'group' | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  const sectionRef = useRef<HTMLElement | null>(null);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    if (mediaQuery.matches) {
      setIsIntroVisible(true);
      setRevealedCards([true, true, true]);
    }
    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) {
        setIsIntroVisible(true);
        setRevealedCards([true, true, true]);
      }
    };
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Set up scroll & intersection listener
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

          // Staged reveals based on scroll progress
          if (rect.top <= windowHeight * 0.90 || progress >= 0.05) {
            setIsIntroVisible(true);
          }
          if (rect.top <= windowHeight * 0.75 || progress >= 0.15) {
            setRevealedCards((prev) => [true, prev[1], prev[2]]);
          }
          if (rect.top <= windowHeight * 0.55 || progress >= 0.32) {
            setRevealedCards((prev) => [true, true, prev[2]]);
          }
          if (rect.top <= windowHeight * 0.35 || progress >= 0.48) {
            setRevealedCards([true, true, true]);
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="roots-of-resilience"
      aria-labelledby="resilience-main-heading"
      className="relative min-h-[820px] lg:min-h-[920px] bg-[#050806] text-zinc-100 py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 flex flex-col justify-between overflow-hidden"
    >
      {/* Anchor target for #services */}
      <span id="services" className="sr-only" />

      {/* 1. Continuous Subterranean Root System Visualization: Connects from Hero & splits into 3 branches */}
      <RootSystemVisual
        scrollProgress={scrollProgress}
        hoveredService={hoveredService}
        prefersReducedMotion={prefersReducedMotion}
      />

      <div className="relative max-w-6xl mx-auto w-full z-20 flex flex-col justify-between flex-1">
        {/* 2. Section Intro: Eyebrow + Master Heading + Supporting Narrative */}
        <ResilienceIntro
          isVisible={isIntroVisible}
          prefersReducedMotion={prefersReducedMotion}
        />

        {/* 3. Three Services: Stacked on Mobile, 3-Column on Desktop */}
        <div className="w-full mt-6 sm:mt-8 lg:mt-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8 items-stretch">
            {(RESILIENCE_CONTENT?.services || []).map((service, index) => {
              // Roots connect progressively on scroll
              const isConnected =
                prefersReducedMotion ||
                (index === 0 && scrollProgress >= 0.15) ||
                (index === 1 && scrollProgress >= 0.32) ||
                (index === 2 && scrollProgress >= 0.48);

              return (
                <RootConnectedCard
                  key={service.id}
                  service={service}
                  index={index}
                  isRevealed={revealedCards[index] || prefersReducedMotion}
                  isHovered={hoveredService === service.id}
                  isRootConnected={isConnected}
                  onHoverChange={(hovered) =>
                    setHoveredService(hovered ? service.id : null)
                  }
                  onExplore={() => onExploreService?.(service.id)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
