import React from 'react';
import { TreePine, Shield, Heart, Phone, Mail, Clock, Video } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer className="bg-[#050806] border-t border-emerald-950 text-zinc-400 text-xs">
      {/* Crisis Banner */}
      <div className="bg-[#14080a] border-b border-red-950/80 py-3 px-4 text-center">
        <p className="max-w-4xl mx-auto text-red-300 text-[11px] sm:text-xs">
          <strong>Emergency / Crisis Notice:</strong> If you are experiencing a mental health emergency or feeling suicidal, please call or text <strong>988</strong> (Suicide & Crisis Lifeline) or text HOME to 741741 (Crisis Text Line). Online therapy is not suitable for active emergency crises.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-900 to-black border border-emerald-700/60 flex items-center justify-center">
                <TreePine className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-lg font-serif font-bold text-white tracking-wide">
                Rooted Ground Therapy
              </span>
            </div>

            <p className="text-zinc-400 text-xs leading-relaxed max-w-sm">
              Providing hyper-realistic, compassionate, and evidence-based virtual psychotherapy across individual, marriage, and group modalities. Nourishing the root system for resilient life growth.
            </p>

            <div className="flex items-center gap-2 text-emerald-400 text-xs">
              <Shield className="w-4 h-4" />
              <span>100% HIPAA-Compliant Telehealth Practice</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif font-bold text-sm mb-3">Therapy Services</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services-strata-section" className="hover:text-emerald-300 transition-colors">
                  Individual Counseling
                </a>
              </li>
              <li>
                <a href="#services-strata-section" className="hover:text-emerald-300 transition-colors">
                  Couples & Marriage
                </a>
              </li>
              <li>
                <a href="#services-strata-section" className="hover:text-emerald-300 transition-colors">
                  Group Healing Cohorts
                </a>
              </li>
              <li>
                <a href="#root-assessment-section" className="hover:text-emerald-300 transition-colors">
                  Find Your Path Quiz
                </a>
              </li>
            </ul>
          </div>

          {/* Clinical Frameworks */}
          <div>
            <h4 className="text-white font-serif font-bold text-sm mb-3">Clinical Modalities</h4>
            <ul className="space-y-2 text-zinc-400 text-xs">
              <li>Somatic Experiencing (SEP)</li>
              <li>Emotionally Focused Therapy (EFT)</li>
              <li>Internal Family Systems (IFS)</li>
              <li>Cognitive Behavioral Therapy (CBT)</li>
              <li>Mindfulness-Based Stress Reduction</li>
            </ul>
          </div>

          {/* Practice Hours & Booking */}
          <div>
            <h4 className="text-white font-serif font-bold text-sm mb-3">Virtual Office Hours</h4>
            <div className="space-y-2 text-xs text-zinc-400">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Mon – Fri: 8:00 AM – 7:30 PM EST</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Saturday: 9:00 AM – 2:00 PM EST</span>
              </div>
              <div className="flex items-center gap-2">
                <Video className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>All Sessions via Encrypted Video</span>
              </div>
            </div>

            <div className="mt-4">
              <button
                onClick={onOpenBooking}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-500 transition-colors shadow-md shadow-red-950"
              >
                Book Consultation
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal bar */}
        <div className="mt-12 pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
          <div>
            &copy; {new Date().getFullYear()} Rooted Ground Psychotherapy & Counseling PLLC. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>HIPAA Notice of Privacy Practices</span>
            <span>Good Faith Estimate Transparency</span>
            <span>Telehealth Consent</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
