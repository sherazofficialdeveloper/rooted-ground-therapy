/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/hero/Hero';
import { ResilienceSection } from './components/resilience/ResilienceSection';
import { About } from './components/about/About';
import { Approach } from './components/approach/Approach';
import { OnlineCounseling } from './components/online/OnlineCounseling';
import { HowItWorks } from './components/process/HowItWorks';
import { BookingSection } from './components/booking/BookingSection';
import { FAQ } from './components/faq/FAQ';
import { FinalCTA } from './components/cta/FinalCTA';
import { Footer } from './components/layout/Footer';
import { BookingModal } from './components/booking/BookingModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [bookingPreselectedService, setBookingPreselectedService] = useState<string>('individual');

  const handleOpenBooking = (serviceId: string = 'individual') => {
    setBookingPreselectedService(serviceId);
    setIsBookingOpen(true);
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F4F1EA] font-sans selection:bg-[#8F2D2D] selection:text-[#F4F1EA] overflow-x-hidden">
      {/* 00 — Global Sticky / Floating Navigation */}
      <Navbar onOpenBooking={() => handleOpenBooking('individual')} />

      <main>
        {/* 
          01 — HERO SECTION
          Grand Photorealistic Tree → Subterranean Roots → Growth & Healing
        */}
        <Hero
          onExploreCounseling={() => handleScrollToSection('roots-of-resilience')}
        />

        {/* 
          02 — ROOTS OF RESILIENCE / COUNSELING SERVICES
          One Tree → One Root System → 3 Root Branches → 3 Services (3-Column Desktop Grid)
        */}
        <ResilienceSection
          onBookSession={() => handleOpenBooking('individual')}
          onExploreService={(serviceId) => handleOpenBooking(serviceId)}
        />

        {/* 
          03 — ABOUT THE THERAPIST
          Asymmetrical layout with authentic portrait, credentials, bio, and philosophy
        */}
        <About
          onOpenBooking={() => handleOpenBooking('individual')}
        />

        {/* 
          05 — COUNSELING APPROACH / PHILOSOPHY
          4 Grounded Pillars: Listen, Understand, Connect, Grow
        */}
        <Approach
          onOpenBooking={() => handleOpenBooking('individual')}
        />

        {/* 
          06 — ONLINE COUNSELING EXPERIENCE
          "Support, Wherever You Are" with telehealth benefits and serene room visual
        */}
        <OnlineCounseling
          onOpenBooking={() => handleOpenBooking('individual')}
        />

        {/* 
          07 — HOW IT WORKS
          3-Step Timeline: 01 Choose Support ── 02 Book Session ── 03 Meet Online
        */}
        <HowItWorks
          onOpenBooking={() => handleOpenBooking('individual')}
        />

        {/* 
          08 — BOOK A SESSION
          Deep atmosphere, pathway switcher, session duration info, appointment scheduling
        */}
        <BookingSection
          onOpenBookingModal={(serviceId) => handleOpenBooking(serviceId || 'individual')}
        />

        {/* 
          09 — FREQUENTLY ASKED QUESTIONS (FAQ)
          Smooth accordion interaction for all common telehealth and booking inquiries
        */}
        <FAQ
          onOpenBooking={() => handleOpenBooking('individual')}
        />

        {/* 
          10 — FINAL CTA
          "Your next chapter can begin here." with subterranean living roots background
        */}
        <FinalCTA
          onOpenBooking={() => handleOpenBooking('individual')}
          onExploreServices={() => handleScrollToSection('services')}
        />
      </main>

      {/* 
        11 — FOOTER
        Comprehensive practice information, crisis notice, navigation links, and licensing
      */}
      <Footer
        onOpenBooking={() => handleOpenBooking('individual')}
      />

      {/* Interactive Modal Dialog for Calendar / Telehealth Scheduling */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialServiceId={bookingPreselectedService}
      />
    </div>
  );
}
