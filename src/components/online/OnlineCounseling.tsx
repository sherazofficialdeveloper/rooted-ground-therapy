import React from 'react';
import { SITE_CONFIG } from '../../config/siteContent';
import { SectionHeader } from '../common/SectionHeader';
import { ShieldCheck, Video, Laptop, Clock, Lock, Sparkles } from 'lucide-react';
import telehealthRoom from '../../assets/images/telehealth_room_1787834043246.jpg';

interface OnlineCounselingProps {
  onOpenBooking: () => void;
}

export const OnlineCounseling: React.FC<OnlineCounselingProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="online-counseling"
      className="relative bg-[#111713] py-24 sm:py-32 overflow-hidden border-y border-white/[0.04]"
      aria-label="Online Telehealth Counseling Experience"
    >
      {/* Background Ambience */}
      <div
        className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-[#183D2B]/20 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 relative z-10 space-y-16">
        {/* Section Header */}
        <SectionHeader
          eyebrow={SITE_CONFIG.onlineExperience.eyebrow}
          heading={SITE_CONFIG.onlineExperience.heading}
          supportingText={SITE_CONFIG.onlineExperience.supportingText}
          alignment="center"
        />

        {/* Two-Column Showcase: Benefits List & High-Resolution Telehealth Room Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Benefits Grid (Spans 6 cols on lg) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {(SITE_CONFIG?.onlineExperience?.benefits || []).map((benefit, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-[#0A0A0A] border border-white/[0.06] hover:border-[#476B52]/40 transition-colors space-y-2.5"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#183D2B]/50 border border-[#476B52]/30 flex items-center justify-center text-[#476B52]">
                    {index === 0 && <Lock className="w-4 h-4" />}
                    {index === 1 && <Laptop className="w-4 h-4" />}
                    {index === 2 && <Clock className="w-4 h-4" />}
                    {index === 3 && <Video className="w-4 h-4" />}
                  </div>
                  <h4 className="font-serif text-lg font-bold text-[#F4F1EA]">
                    {benefit.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#B8B8B0] font-sans leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Compliance Guarantee Bar */}
            <div className="p-4 rounded-xl bg-[#0A0A0A] border border-[#183D2B] flex items-center justify-between gap-3 text-xs text-[#B8B8B0]">
              <div className="flex items-center gap-2 text-[#476B52]">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <span className="font-mono uppercase font-bold tracking-wider text-[11px]">
                  {SITE_CONFIG.onlineExperience.note}
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenBooking}
                className="shrink-0 px-3.5 py-1.5 rounded-lg bg-[#8F2D2D] hover:bg-[#a63434] text-[#F4F1EA] text-xs font-semibold transition-colors"
              >
                Book Online
              </button>
            </div>
          </div>

          {/* Right Column: Serene Virtual Telehealth Space Imagery (Spans 6 cols on lg) */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden bg-[#0A0A0A] border border-[#476B52]/30 shadow-2xl group">
              <img
                src={telehealthRoom}
                alt="Comfortable, warm, and private online counseling environment"
                className="w-full h-auto object-cover aspect-[16/10] filter brightness-[0.95] contrast-[1.05] group-hover:scale-102 transition-transform duration-700"
                loading="lazy"
              />

              {/* Subdued Bottom Gradient Overlay with Label */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80 pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0A0A0A]/90 backdrop-blur-md border border-white/[0.08] flex items-center justify-between text-xs">
                <div className="space-y-0.5">
                  <div className="font-serif text-sm font-bold text-[#F4F1EA]">
                    A Grounded Sanctuary at Home
                  </div>
                  <div className="text-[11px] text-[#B8B8B0]">
                    Connect securely from anywhere in your state
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[#476B52] font-mono text-[11px]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>No Commute Required</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
