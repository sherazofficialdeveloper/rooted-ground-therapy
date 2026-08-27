import React from 'react';
import { SITE_CONFIG } from '../../config/siteContent';
import { Trees, Mail, Phone, Clock, ArrowUp, Calendar, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#070B08] text-[#B8B8B0] border-t border-white/[0.08] pt-16 sm:pt-20 pb-12 overflow-hidden">
      {/* Subtle Root Accent Pattern */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-[#183D2B]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/[0.06]">
          {/* Column 1: Brand & Philosophy (Spans 4 cols on lg) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#183D2B] border border-[#476B52]/40 flex items-center justify-center text-[#476B52]">
                <Trees className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-wide text-[#F4F1EA]">
                {SITE_CONFIG.practiceName}
              </span>
            </div>

            <p className="text-sm text-[#B8B8B0] leading-relaxed max-w-sm">
              {SITE_CONFIG.footer.description}
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#183D2B]/80 hover:bg-[#183D2B] text-[#F4F1EA] border border-[#476B52]/50 text-xs font-semibold tracking-wider transition-all"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Schedule Telehealth Session</span>
              </button>
            </div>
          </div>

          {/* Column 2: Navigation Links (Spans 2 cols on lg) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-[#476B52] font-semibold">
              Exploration
            </h4>
            <ul className="space-y-2 text-sm">
              {(SITE_CONFIG?.navigation || []).map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="hover:text-[#F4F1EA] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services (Spans 3 cols on lg) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-[#476B52] font-semibold">
              Counseling Pathways
            </h4>
            <ul className="space-y-2 text-sm">
              {(SITE_CONFIG?.services || []).map((svc) => (
                <li key={svc.id}>
                  <a
                    href="#services"
                    className="hover:text-[#F4F1EA] transition-colors flex items-center gap-2"
                  >
                    <span className="font-mono text-xs text-[#476B52]">{svc.number}</span>
                    <span>{svc.type}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Telehealth Info (Spans 3 cols on lg) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-[#476B52] font-semibold">
              Telehealth Practice
            </h4>
            <ul className="space-y-2.5 text-xs text-[#B8B8B0]">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#476B52] shrink-0" />
                <span>{SITE_CONFIG.contact.email}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#476B52] shrink-0" />
                <span>{SITE_CONFIG.contact.phone}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#476B52] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.hours}</span>
              </li>
            </ul>

            <div className="p-3 rounded-xl bg-[#111713] border border-white/[0.04] text-[11px] text-[#B8B8B0]/80 flex items-center gap-2 mt-4">
              <ShieldCheck className="w-4 h-4 text-[#476B52] shrink-0" />
              <span>State Board Licensed & HIPAA Compliant</span>
            </div>
          </div>
        </div>

        {/* Legal & Emergency Disclaimers */}
        <div className="py-6 border-b border-white/[0.04] space-y-2 text-xs text-[#B8B8B0]/70 leading-relaxed">
          <p>{SITE_CONFIG.footer.confidentialityNotice}</p>
          <p className="text-[#B85A4A]/90 font-medium">
            {SITE_CONFIG.footer.crisisNotice}
          </p>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B8B8B0]/60">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.practiceName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 hover:text-[#F4F1EA] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#476B52] px-2 py-1 rounded"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#476B52]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
