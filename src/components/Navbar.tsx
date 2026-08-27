import React, { useState } from 'react';
import { Calendar, Volume2, VolumeX, Menu, X, TreePine, Video } from 'lucide-react';
import { ambianceAudio } from '../utils/audioAmbiance';

interface NavbarProps {
  onOpenBooking: () => void;
  scrollProgress: number;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, scrollProgress }) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleSound = () => {
    const active = ambianceAudio.toggle();
    setIsPlayingAudio(active);
  };

  const depth = Math.round(scrollProgress * 25);

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#070a08]/90 backdrop-blur-md border-b border-emerald-950/80 transition-all duration-300">
      {/* Top Urgent Help / Telehealth Strip */}
      <div className="bg-[#05110c] border-b border-emerald-950/60 px-4 py-1 text-center text-[11px] text-zinc-400 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-zinc-300 font-medium">100% Online Sessions Available Nationwide</span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-zinc-400">
          <span>In immediate crisis? Call/Text <strong>988</strong></span>
          <span className="text-zinc-600">|</span>
          <span className="text-emerald-400 font-mono">Subsurface Depth: -{depth}m</span>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a 
          href="#"
          className="flex items-center gap-3 group text-left cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-900 to-black border border-emerald-700/60 flex items-center justify-center shadow-md shadow-emerald-950/50 group-hover:border-red-500 transition-colors">
            <TreePine className="w-6 h-6 text-emerald-400 group-hover:text-red-400 transition-colors" />
          </div>
          <div>
            <div className="text-lg font-serif font-bold text-white tracking-wide leading-none group-hover:text-emerald-300 transition-colors">
              Rooted Ground
            </div>
            <div className="text-[10px] uppercase font-mono tracking-widest text-emerald-400/90 font-medium">
              Psychotherapy & Counseling
            </div>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-medium uppercase tracking-wider text-zinc-300">
          <a href="#services-strata-section" className="hover:text-emerald-400 transition-colors">
            Therapy Services
          </a>
          <a href="#root-philosophy-section" className="hover:text-emerald-400 transition-colors">
            Root Philosophy
          </a>
          <a href="#telehealth-experience-section" className="hover:text-emerald-400 transition-colors">
            Online Telehealth
          </a>
          <a href="#therapist-profile-section" className="hover:text-emerald-400 transition-colors">
            Clinician
          </a>
          <a href="#testimonials-section" className="hover:text-emerald-400 transition-colors">
            Stories
          </a>
          <a href="#faq-section" className="hover:text-emerald-400 transition-colors">
            FAQ & Rates
          </a>
        </nav>

        {/* Right CTA Area & Audio Toggle */}
        <div className="flex items-center gap-3">
          {/* Ambient Grounding Sound Toggle */}
          <button
            id="ambient-sound-toggle-btn"
            onClick={toggleSound}
            title={isPlayingAudio ? "Mute ambient grounding sound" : "Play calming ambient earth sound (Web Audio)"}
            className={`p-2 rounded-lg border text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
              isPlayingAudio
                ? 'bg-emerald-950 border-emerald-500 text-emerald-300 shadow-sm shadow-emerald-900'
                : 'bg-black/60 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
            }`}
          >
            {isPlayingAudio ? (
              <>
                <Volume2 className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span className="hidden xl:inline text-[11px]">Calm Audio: ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-zinc-400" />
                <span className="hidden xl:inline text-[11px]">Ambient Sound</span>
              </>
            )}
          </button>

          {/* Direct Booking CTA Button (Red Accent) */}
          <button
            id="nav-book-consult-btn"
            onClick={onOpenBooking}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-500 active:bg-red-700 transition-all shadow-md shadow-red-950/50 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Book Calendar</span>
            <span className="sm:hidden">Book</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-zinc-400 hover:text-white"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0a0f0c] border-b border-emerald-950 px-4 py-6 text-sm text-zinc-300 space-y-4">
          <a
            href="#services-strata-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 hover:text-emerald-400"
          >
            Therapy Services (Individual, Couples, Group)
          </a>
          <a
            href="#root-philosophy-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 hover:text-emerald-400"
          >
            Root Philosophy & Nervous System
          </a>
          <a
            href="#telehealth-experience-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 hover:text-emerald-400"
          >
            100% Online Telehealth Setup
          </a>
          <a
            href="#therapist-profile-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 hover:text-emerald-400"
          >
            Meet Your Licensed Therapist
          </a>
          <a
            href="#root-assessment-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 hover:text-emerald-400"
          >
            Find Your Growth Path Quiz
          </a>
          <a
            href="#faq-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 hover:text-emerald-400"
          >
            Insurance, Fees & FAQ
          </a>
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 rounded-xl text-center text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-500"
            >
              Book Consultation Calendar
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
