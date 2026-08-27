import React from 'react';
import { SITE_CONFIG } from '../../config/siteContent';
import { SectionHeader } from '../common/SectionHeader';
import { Award, Shield, Video, Calendar, Sparkles } from 'lucide-react';
import therapistPortrait from '../../assets/images/therapist_portrait_1787834023390.jpg';

interface AboutProps {
  onOpenBooking: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="about"
      className="relative bg-[#111713] py-24 sm:py-32 overflow-hidden border-y border-white/[0.04]"
      aria-label="About The Therapist"
    >
      {/* Environmental Lighting */}
      <div
        className="absolute top-0 right-1/4 w-96 h-96 bg-[#183D2B]/20 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 relative z-10 space-y-16">
        {/* Section Header */}
        <SectionHeader
          eyebrow={SITE_CONFIG.about.eyebrow}
          heading={SITE_CONFIG.about.heading}
          supportingText={SITE_CONFIG.about.subheading}
          alignment="center"
        />

        {/* Asymmetrical Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Photorealistic Portrait with Organic Framing (Spans 5 cols on lg) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-md mx-auto">
              {/* Decorative subterranean border & glow */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-b from-[#476B52]/30 via-[#183D2B]/40 to-transparent blur-md -z-10" />

              <div className="relative rounded-2xl overflow-hidden bg-[#0A0A0A] border border-[#476B52]/40 shadow-2xl">
                <img
                  src={therapistPortrait}
                  alt="Therapist in warm, supportive clinical office setting"
                  className="w-full h-auto object-cover aspect-[4/5] filter brightness-[0.96] contrast-[1.04]"
                  loading="lazy"
                />

                {/* Subterranean gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80 pointer-events-none" />

                {/* Bottom Photo Caption Banner */}
                <div className="absolute bottom-0 inset-x-0 p-5 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#476B52] animate-pulse" />
                    <span className="text-xs font-mono tracking-wider text-[#476B52] uppercase font-bold">
                      Online Telehealth Practice
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#F4F1EA]">
                    {SITE_CONFIG.therapist.name}
                  </h3>
                  <p className="text-xs text-[#B8B8B0]">
                    {SITE_CONFIG.therapist.title}
                  </p>
                </div>
              </div>

              {/* Telehealth Badge Floating */}
              <div className="mt-4 p-3.5 rounded-xl bg-[#0A0A0A]/90 border border-white/[0.08] backdrop-blur-md flex items-center justify-between text-xs text-[#B8B8B0]">
                <div className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-[#476B52]" />
                  <span>Confidential Video Sessions</span>
                </div>
                <span className="text-[10px] font-mono text-[#476B52] uppercase tracking-wider bg-[#183D2B]/40 px-2 py-0.5 rounded">
                  HIPAA Secure
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Bio, Philosophy & Credentials (Spans 7 cols on lg) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Direct Philosophy Statement */}
            <div className="relative pl-6 border-l-2 border-[#8F2D2D] space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-[#B85A4A] font-semibold block">
                Therapeutic Stance
              </span>
              <p className="font-serif text-xl sm:text-2xl text-[#F4F1EA] italic leading-relaxed">
                "{SITE_CONFIG.about.quote}"
              </p>
            </div>

            {/* Narrative Bio Paragraphs */}
            <div className="space-y-4 text-sm sm:text-base text-[#B8B8B0] font-sans leading-[1.75]">
              {(SITE_CONFIG?.therapist?.bioParagraphs || []).map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            {/* Structured Credentials Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {(SITE_CONFIG?.about?.credentials || []).map((item, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-[#0A0A0A] border border-white/[0.06] space-y-1.5"
                >
                  <div className="flex items-center gap-1.5 text-[#476B52]">
                    <Shield className="w-3.5 h-3.5 shrink-0" />
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#B8B8B0]">
                      {item.label}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[#F4F1EA]">
                    {item.value}
                  </div>
                  {item.detail && (
                    <div className="text-[11px] text-[#B8B8B0]/70 font-sans">
                      {item.detail}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Interaction */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#8F2D2D] hover:bg-[#a63434] text-[#F4F1EA] text-sm font-semibold tracking-wider transition-all duration-200 shadow-lg shadow-black/40 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule an Initial Consultation</span>
              </button>

              <a
                href="#approach"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-transparent hover:bg-white/[0.04] text-[#B8B8B0] hover:text-[#F4F1EA] text-sm font-medium transition-colors"
              >
                <Sparkles className="w-4 h-4 text-[#476B52]" />
                <span>Explore Therapeutic Approach</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
