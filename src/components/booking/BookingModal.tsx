import React, { useState } from 'react';
import { SITE_CONFIG } from '../../config/siteContent';
import {
  X,
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Video,
  ExternalLink,
  User,
  HeartHandshake,
  Users,
} from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialServiceId = 'individual',
}) => {
  const [selectedService, setSelectedService] = useState<string>(initialServiceId);
  const [selectedDate, setSelectedDate] = useState<string>('Tomorrow, 10:00 AM');
  const [clientName, setClientName] = useState<string>('');
  const [clientEmail, setClientEmail] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [clientNote, setClientNote] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const currentServiceObj = SITE_CONFIG.services.find((s) => s.id === selectedService) || SITE_CONFIG.services[0];

  const availableSlots = [
    'Tomorrow • 10:00 AM',
    'Tomorrow • 2:30 PM',
    'Thursday • 11:15 AM',
    'Thursday • 4:00 PM',
    'Friday • 1:00 PM',
    'Next Monday • 10:30 AM',
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-dialog-title"
    >
      <div className="relative w-full max-w-xl bg-[#0C120E] border border-[#183D2B] rounded-3xl shadow-2xl p-6 sm:p-9 text-[#F4F1EA] overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#183D2B] via-[#8F2D2D] to-[#476B52]" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#B8B8B0] hover:text-[#F4F1EA] hover:bg-[#111713] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#476B52]"
          aria-label="Close booking modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="py-10 text-center space-y-5">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#183D2B]/80 border border-[#476B52] flex items-center justify-center text-[#476B52]">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-3xl font-bold text-[#F4F1EA]">
                Consultation Requested
              </h3>
              <p className="text-sm text-[#B8B8B0] max-w-md mx-auto leading-relaxed">
                Thank you, <span className="text-[#F4F1EA] font-semibold">{clientName || 'valued client'}</span>. Your appointment request for{' '}
                <span className="text-[#476B52] font-semibold">{currentServiceObj.type}</span> has been securely received.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070A08] border border-white/[0.06] text-xs text-[#B8B8B0] max-w-md mx-auto space-y-2 text-left">
              <div className="flex items-center gap-2 text-[#476B52] font-mono font-bold uppercase">
                <Video className="w-4 h-4" />
                <span>Next Steps for Your Virtual Session</span>
              </div>
              <p>
                1. You will receive an email confirmation with your private, encrypted telehealth video link.
              </p>
              <p>
                2. A brief confidential intake form will be sent to review prior to your session.
              </p>
            </div>

            <div className="pt-4 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="px-6 py-3 rounded-xl bg-[#183D2B] hover:bg-[#234d3c] text-xs font-bold uppercase tracking-wider text-[#F4F1EA] transition-colors"
              >
                Return to Overview
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#183D2B]/40 border border-[#476B52]/40 text-[11px] font-mono text-[#476B52] uppercase tracking-wider mb-2">
                <Video className="w-3.5 h-3.5" />
                Telehealth Virtual Practice
              </div>
              <h2
                id="booking-dialog-title"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#F4F1EA]"
              >
                Schedule Your Session
              </h2>
              <p className="text-xs sm:text-sm text-[#B8B8B0] mt-1">
                Select your counseling pathway and preferred appointment time.
              </p>
            </div>

            {/* 1. Pathway Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#B8B8B0]">
                1. Select Counseling Focus
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(SITE_CONFIG?.services || []).map((svc) => (
                  <button
                    type="button"
                    key={svc.id}
                    onClick={() => setSelectedService(svc.id)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-medium border text-center transition-all cursor-pointer ${
                      selectedService === svc.id
                        ? 'bg-[#183D2B] border-[#476B52] text-[#F4F1EA] shadow-md shadow-[#183D2B]/50'
                        : 'bg-[#070A08] border-white/[0.06] text-[#B8B8B0] hover:border-white/[0.15]'
                    }`}
                  >
                    <span className="font-mono text-[10px] block opacity-70 mb-0.5">{svc.number}</span>
                    <span className="font-serif font-bold text-xs block">{(svc.type || '').replace(' COUNSELING', '')}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Slot Selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#B8B8B0]">
                  2. Select Preferred Time Slot
                </label>
                <a
                  href={SITE_CONFIG.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-[#476B52] hover:text-[#F4F1EA] inline-flex items-center gap-1"
                >
                  <span>Open Full Calendar</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {(availableSlots || []).map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    onClick={() => setSelectedDate(slot)}
                    className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedDate === slot
                        ? 'bg-[#8F2D2D]/30 border-[#8F2D2D] text-[#F4F1EA] font-semibold'
                        : 'bg-[#070A08] border-white/[0.06] text-[#B8B8B0] hover:border-white/[0.15]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Contact Inputs */}
            <div className="space-y-3 pt-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#B8B8B0]">
                3. Your Information
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#070A08] border border-white/[0.08] text-[#F4F1EA] text-xs placeholder:text-[#B8B8B0]/50 focus:outline-none focus:border-[#476B52]"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#070A08] border border-white/[0.08] text-[#F4F1EA] text-xs placeholder:text-[#B8B8B0]/50 focus:outline-none focus:border-[#476B52]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="tel"
                  placeholder="Phone Number (Optional)"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070A08] border border-white/[0.08] text-[#F4F1EA] text-xs placeholder:text-[#B8B8B0]/50 focus:outline-none focus:border-[#476B52]"
                />
                <input
                  type="text"
                  placeholder="Goals or Notes (Optional)"
                  value={clientNote}
                  onChange={(e) => setClientNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070A08] border border-white/[0.08] text-[#F4F1EA] text-xs placeholder:text-[#B8B8B0]/50 focus:outline-none focus:border-[#476B52]"
                />
              </div>
            </div>

            {/* HIPAA Notice */}
            <div className="flex items-center gap-2 text-[11px] text-[#B8B8B0] bg-[#070A08] p-3 rounded-xl border border-[#183D2B]">
              <ShieldCheck className="w-4 h-4 text-[#476B52] shrink-0" />
              <span>100% Encrypted & HIPAA Compliant Virtual Telehealth Practice.</span>
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs font-medium text-[#B8B8B0] hover:text-[#F4F1EA] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-[#F4F1EA] bg-[#8F2D2D] hover:bg-[#a63434] shadow-lg shadow-black/50 transition-all cursor-pointer flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Confirm Telehealth Session</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
