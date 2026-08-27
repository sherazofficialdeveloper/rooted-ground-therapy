import React, { useState, useEffect } from 'react';
import { SITE_CONFIG } from '../../config/siteContent';
import { Menu, X, Calendar, Trees } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith('#')) {
      const targetId = href.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/[0.06] shadow-xl py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a
          href="#hero-section"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#476B52] rounded-lg"
          aria-label={`${SITE_CONFIG.practiceName} Home`}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#183D2B] to-[#0A0A0A] border border-[#476B52]/40 flex items-center justify-center text-[#476B52] group-hover:border-[#476B52] group-hover:text-[#F4F1EA] transition-colors shadow-inner">
            <Trees className="w-5 h-5" />
          </div>
          <div>
            <span className="font-serif text-lg sm:text-xl font-bold tracking-wide text-[#F4F1EA] block leading-tight">
              {SITE_CONFIG.practiceName}
            </span>
            <span className="text-[10px] font-mono tracking-[0.14em] uppercase text-[#B8B8B0]/70 block">
              Online Psychotherapy
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-7 lg:gap-8"
          aria-label="Main Navigation"
        >
          {(SITE_CONFIG?.navigation || []).map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="text-sm font-medium text-[#B8B8B0] hover:text-[#F4F1EA] tracking-wide transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#476B52] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action Button: Book a Session */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenBooking}
            id="nav-book-session-btn"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#8F2D2D] hover:bg-[#a63434] text-[#F4F1EA] text-xs sm:text-sm font-semibold tracking-wider transition-all duration-200 shadow-md shadow-black/40 hover:shadow-lg active:scale-[0.98] cursor-pointer"
            aria-label="Book an online counseling session"
          >
            <Calendar className="w-4 h-4" />
            <span>Book a Session</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2.5 rounded-xl bg-[#111713] border border-white/[0.08] text-[#F4F1EA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#476B52]"
          aria-expanded={isMobileMenuOpen}
          aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0A0A0A]/98 backdrop-blur-xl border-b border-white/[0.08] px-6 py-6 space-y-4 animate-in fade-in duration-200">
          <nav className="flex flex-col space-y-3" aria-label="Mobile Navigation">
            {(SITE_CONFIG?.navigation || []).map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="text-base font-medium text-[#B8B8B0] hover:text-[#F4F1EA] py-2 border-b border-white/[0.04] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#8F2D2D] hover:bg-[#a63434] text-[#F4F1EA] text-sm font-semibold tracking-wider transition-all shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Session</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
