import React from 'react';
import { Award, BookOpen, Heart, Shield, CheckCircle2, Calendar, MessageSquareQuote } from 'lucide-react';
import therapistImg from '../assets/images/therapist_portrait_1787834023390.jpg';

interface TherapistSectionProps {
  onOpenBooking: () => void;
}

export const TherapistSection: React.FC<TherapistSectionProps> = ({ onOpenBooking }) => {
  return (
    <section 
      id="therapist-profile-section"
      className="relative bg-[#080d0a] py-20 px-4 sm:px-6 lg:px-8 border-t border-zinc-900 text-zinc-100"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Professional Portrait */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-emerald-900/60 shadow-2xl group">
              <img
                src={therapistImg}
                alt="Dr. Marcus Vance, Licensed Marriage & Family Therapist and Somatic Practitioner"
                className="w-full h-[450px] sm:h-[520px] object-cover object-top filter brightness-95 contrast-105 group-hover:scale-102 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              {/* Badges on Portrait */}
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-emerald-950/90 text-emerald-300 border border-emerald-600/40 text-xs font-mono font-semibold">
                    LMFT #104829
                  </span>
                  <span className="px-2.5 py-1 rounded bg-red-950/90 text-red-300 border border-red-700/40 text-xs font-mono font-semibold">
                    12+ Years Clinical Practice
                  </span>
                </div>
                <p className="text-xs text-zinc-300">
                  "Healing is not about becoming someone new—it is about remembering who you were before the soil turned dry."
                </p>
              </div>
            </div>
          </div>

          {/* Right: Clinical Bio & Credentials */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-950/80 text-emerald-400 border border-emerald-800/40">
              <Award className="w-3.5 h-3.5" />
              Clinical Director & Lead Psychotherapist
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
              Dr. Marcus Vance, LMFT, PsyD
            </h2>
            <div className="text-emerald-400 text-sm font-medium">
              Somatic Attachment Specialist • Certified EFT Couples Therapist
            </div>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Hello, and welcome. For over a decade, I have guided individuals, couples, and groups through the deepest thickets of emotional pain, marital disconnection, and unresolved trauma. 
              My practice is built on a simple botanical truth: lasting psychological freedom never comes from superficial advice—it emerges when we bravely tend to our subsurface root system.
            </p>

            {/* Core Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-black/40 border border-zinc-800">
                <Heart className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Unconditional Warmth</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">A collaborative, zero-judgment atmosphere where all parts of you are welcome.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-black/40 border border-zinc-800">
                <BookOpen className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Evidence-Based Science</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">Synthesizing polyvagal neuroscience, IFS parts work, and Gottman interventions.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-black/40 border border-zinc-800">
                <Shield className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Trauma-Informed Pacing</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">We move strictly at the pace of your nervous system's capacity for safety.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-black/40 border border-zinc-800">
                <Award className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Direct & Actionable</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">Real tools and somatic practices you can implement between weekly sessions.</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <button
                id="therapist-book-consult-btn"
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-500 active:bg-red-700 shadow-xl shadow-red-950/60 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book 15-Min Free Call with Dr. Vance</span>
              </button>
              <span className="text-xs text-zinc-400">
                No credit card required for initial call
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
