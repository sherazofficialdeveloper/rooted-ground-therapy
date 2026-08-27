import React, { useState } from 'react';
import { HERO_CONTENT } from '../../config/heroContent';
import { ShieldCheck, Menu, X, TreePine, Calendar } from 'lucide-react';

interface HeroNavbarProps {
  onOpenBooking: () => void;
  scrollProgress: number;
}

export const HeroNavbar: React.FC<HeroNavbarProps> = ({ onOpenBooking, scrollProgress }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { brand, navigation } = HERO_CONTENT;

  // Fade navbar slightly or adjust background as user enters deep subterranean phases
  const isDeepScrolled = scrollProgress > 0.3;

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isDeepScrolled
          ? 'bg-[#050806]/90 backdrop-blur-md border-b border-emerald-950/60 shadow-lg shadow-black/40 py-3'
          : 'bg-gradient-to-b from-[#050806]/85 via-[#050806]/40 to-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a
          href="#"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-lg p-1"
          aria-label={`${brand.name} - Home`}
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-950 to-[#0b140f] border border-emerald-800/50 flex items-center justify-center shadow-inner group-hover:border-emerald-600 transition-colors">
            <TreePine className="w-5 h-5 text-emerald-400 group-hover:scale-105 transition-transform" />
          </div>
          <div>
            <span className="font-serif text-lg sm:text-xl font-bold tracking-wide text-zinc-100 group-hover:text-white transition-colors block leading-none">
              {brand.name}
            </span>
            <span className="text-[10px] tracking-widest uppercase text-emerald-400/80 font-mono mt-0.5 block">
              {brand.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          role="navigation"
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-7 text-xs uppercase tracking-wider font-semibold text-zinc-300"
        >
          {(navigation?.links || []).map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-zinc-300 hover:text-white transition-colors relative py-1 focus:outline-none focus-visible:text-emerald-300 focus-visible:underline"
            >
              {link.label}
            </a>
          ))}

          <div className="h-4 w-[1px] bg-zinc-800" aria-hidden="true" />

          {/* Telehealth status tag */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/40 border border-emerald-800/40 text-[11px] text-emerald-300 lowercase font-normal">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>telehealth active</span>
          </div>
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenBooking}
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-red-700 via-red-600 to-red-800 hover:from-red-600 hover:to-red-700 shadow-md shadow-red-950/80 border border-red-500/30 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black active:scale-[0.98]"
            aria-label={navigation.ctaLabel}
          >
            <Calendar className="w-3.5 h-3.5 text-red-200 group-hover:rotate-6 transition-transform" />
            <span>{navigation.ctaLabel}</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#070b09] border-b border-zinc-800 px-6 py-5 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-3 text-sm font-medium text-zinc-200">
            {(navigation?.links || []).map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-emerald-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-zinc-800">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-500 shadow-md text-center flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>{navigation.ctaLabel}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
