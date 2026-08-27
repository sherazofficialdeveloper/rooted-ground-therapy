import React from 'react';
import { Calendar, Shield, Sparkles, ArrowDown, Video, CheckCircle2, ChevronRight } from 'lucide-react';
import heroImg from '../assets/images/grand_tree_hero_1787833983294.jpg';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onScrollToRoots: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking, onScrollToRoots }) => {
  return (
    <section 
      id="hero-canopy-section"
      className="relative min-h-[92vh] flex flex-col justify-between bg-[#070a08] overflow-hidden pt-24 pb-12 px-4 sm:px-6 lg:px-8 text-white"
    >
      {/* Hyper-realistic Grand Tree Background with Cinematic Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-75 transform scale-105 transition-transform duration-1000"
        style={{ 
          backgroundImage: `url(${heroImg})`,
          filter: 'contrast(1.1) brightness(0.65)'
        }}
      />

      {/* Atmospheric Vignette and Color Grading (Black, Emerald Green, Red Undertones) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070a08]/90 via-[#070a08]/40 to-[#070a08] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#070a08]/95 via-transparent to-[#070a08]/90 pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#070a08] to-transparent pointer-events-none" />

      {/* Top Floating Telehealth Notice */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex justify-center mb-6">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-emerald-800/60 shadow-lg text-xs font-medium text-emerald-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <Video className="w-3.5 h-3.5 text-emerald-400" />
          <span>100% Virtual Telehealth • Confidential Online Psychotherapy</span>
          <span className="hidden sm:inline text-zinc-500">•</span>
          <span className="hidden sm:inline text-zinc-400">Accepting New Clients</span>
        </div>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex-1 flex flex-col justify-center items-center py-8">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-red-400 font-bold mb-4 bg-red-950/60 border border-red-900/60 px-3.5 py-1 rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Deep-Rooted Psychotherapy Practice</span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-zinc-100 leading-[1.1] drop-shadow-2xl">
          Deep Roots. <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-emerald-400 to-emerald-200">
            Grounded Healing.
          </span> <br />
          <span className="text-zinc-200 font-normal italic font-serif">
            Resilient Growth.
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-xl text-zinc-300 max-w-2xl font-light leading-relaxed drop-shadow">
          Compassionate virtual psychotherapy for individuals, couples, and groups. 
          When we tend to the unseen roots beneath our pain, our entire life blossoms above ground.
        </p>

        {/* Primary Call to Actions (Red and Emerald accents) */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md sm:max-w-none">
          <button
            id="hero-book-consultation-btn"
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm sm:text-base font-bold tracking-wide uppercase text-white bg-red-600 hover:bg-red-500 active:bg-red-700 transition-all duration-300 shadow-xl shadow-red-950/80 flex items-center justify-center gap-3 cursor-pointer group"
          >
            <Calendar className="w-5 h-5 text-red-200" />
            <span>Book Free 15-Min Consult</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            id="hero-explore-roots-btn"
            onClick={onScrollToRoots}
            className="w-full sm:w-auto px-7 py-4 rounded-xl text-sm sm:text-base font-semibold tracking-wide text-zinc-200 hover:text-white bg-black/60 hover:bg-black/90 border border-emerald-800/80 hover:border-emerald-600 transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <span>Follow Roots to Services</span>
            <ArrowDown className="w-4 h-4 text-emerald-400 animate-bounce" />
          </button>
        </div>

        {/* Trust Badges */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-zinc-400 font-medium">
          <div className="flex items-center gap-1.5 justify-center bg-black/40 px-3 py-1.5 rounded-lg border border-zinc-800/80">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Licensed Clinicians</span>
          </div>
          <div className="flex items-center gap-1.5 justify-center bg-black/40 px-3 py-1.5 rounded-lg border border-zinc-800/80">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>HIPAA Encrypted</span>
          </div>
          <div className="flex items-center gap-1.5 justify-center bg-black/40 px-3 py-1.5 rounded-lg border border-zinc-800/80">
            <Video className="w-4 h-4 text-emerald-400" />
            <span>100% Online Comfort</span>
          </div>
          <div className="flex items-center gap-1.5 justify-center bg-black/40 px-3 py-1.5 rounded-lg border border-zinc-800/80">
            <Calendar className="w-4 h-4 text-emerald-400" />
            <span>Direct Calendar Sync</span>
          </div>
        </div>
      </div>

      {/* Downward Root Growth Scroll Prompt */}
      <div 
        onClick={onScrollToRoots}
        className="relative z-10 flex flex-col items-center justify-center gap-2 text-zinc-400 hover:text-emerald-300 transition-colors cursor-pointer pt-4 group"
      >
        <span className="text-[11px] uppercase tracking-widest font-mono">
          Scroll Down to Descend into the Root System
        </span>
        <div className="w-6 h-10 rounded-full border-2 border-emerald-600/50 flex justify-center p-1 group-hover:border-emerald-400 transition-colors">
          <div className="w-1.5 h-3 bg-red-500 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};
