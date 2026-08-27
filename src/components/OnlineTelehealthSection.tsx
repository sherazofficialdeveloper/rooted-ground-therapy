import React, { useState } from 'react';
import { Video, ShieldCheck, Wifi, Coffee, Lock, CheckCircle2, Laptop } from 'lucide-react';
import telehealthImg from '../assets/images/telehealth_room_1787834043246.jpg';

export const OnlineTelehealthSection: React.FC = () => {
  const [techChecked, setTechChecked] = useState<{ mic: boolean; cam: boolean; internet: boolean }>({
    mic: true,
    cam: true,
    internet: true
  });

  return (
    <section 
      id="telehealth-experience-section"
      className="relative bg-[#060a08] py-20 px-4 sm:px-6 lg:px-8 border-t border-zinc-900 text-zinc-100"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Telehealth Image with Atmospheric Framing */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-emerald-900/60 shadow-2xl">
              <img
                src={telehealthImg}
                alt="Cozy confidential online telehealth therapy sanctuary"
                className="w-full h-[380px] sm:h-[460px] object-cover object-center transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-black/80 backdrop-blur-md border border-emerald-800/60 flex items-center gap-4">
                <div className="p-3 rounded-lg bg-emerald-950/80 border border-emerald-600/40 text-emerald-400">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Military-Grade 256-Bit HIPAA Encryption</h4>
                  <p className="text-xs text-zinc-400">Zero data retention, no recordings, 100% confidential audio/video.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Telehealth Advantages & Comfort */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-950/80 text-emerald-400 border border-emerald-800/40">
              <Video className="w-3.5 h-3.5" />
              100% Virtual Practice
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
              Healing in Your Own Sacred Sanctuary
            </h2>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Virtual psychotherapy removes the stress of traffic, parking, and uncomfortable clinic waiting rooms. 
              By attending sessions from your favorite chair, with your warm tea and familiar surroundings, your nervous system naturally drops into a deeper state of safety and receptivity.
            </p>

            {/* Benefit Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#0b120e] border border-zinc-800/80">
                <Coffee className="w-5 h-5 text-emerald-400 mb-2" />
                <h4 className="text-sm font-semibold text-white">Zero Commute Stress</h4>
                <p className="text-xs text-zinc-400 mt-1">Seamlessly step into therapy between work or family commitments.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#0b120e] border border-zinc-800/80">
                <ShieldCheck className="w-5 h-5 text-emerald-400 mb-2" />
                <h4 className="text-sm font-semibold text-white">100% Discretion</h4>
                <p className="text-xs text-zinc-400 mt-1">Total privacy without ever running into acquaintances in waiting areas.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#0b120e] border border-zinc-800/80">
                <Wifi className="w-5 h-5 text-emerald-400 mb-2" />
                <h4 className="text-sm font-semibold text-white">Any Device, Anywhere</h4>
                <p className="text-xs text-zinc-400 mt-1">Join in 1 click from your Mac, PC, iPhone, iPad, or Android.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#0b120e] border border-zinc-800/80">
                <Laptop className="w-5 h-5 text-red-400 mb-2" />
                <h4 className="text-sm font-semibold text-white">Couples in Split Locations</h4>
                <p className="text-xs text-zinc-400 mt-1">Partners can join the same couples session from different offices.</p>
              </div>
            </div>

            {/* Quick Session Prep Checklist */}
            <div className="p-4 rounded-xl bg-black/60 border border-emerald-950">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block mb-2 font-semibold">
                Quick Telehealth Readiness
              </span>
              <div className="flex flex-wrap gap-4 text-xs text-zinc-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Private Room
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Headphones / Earbuds
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Warm Water or Tea
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Stable Wi-Fi Connection
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
