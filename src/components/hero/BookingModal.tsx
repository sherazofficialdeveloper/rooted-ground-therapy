import React, { useState } from 'react';
import { HERO_CONTENT } from '../../config/heroContent';
import { X, Calendar, Clock, ShieldCheck, CheckCircle2, Video, ArrowUpRight } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const { bookingConfig, brand } = HERO_CONTENT;
  const [selectedModality, setSelectedModality] = useState('individual');
  const [selectedDay, setSelectedDay] = useState('tomorrow');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (bookingConfig.externalRedirect && bookingConfig.bookingUrl) {
      window.open(bookingConfig.bookingUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-dialog-title"
    >
      <div className="relative w-full max-w-lg bg-[#0a100d] border border-emerald-900/60 rounded-2xl shadow-2xl p-6 sm:p-8 text-zinc-100 overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-600 via-red-600 to-emerald-600" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800/60 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          aria-label="Close booking modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-white">
              Consultation Requested
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-sm mx-auto leading-relaxed">
              Thank you. You will receive a secure telehealth invitation and intake package via email shortly.
            </p>
            <div className="pt-4">
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold uppercase tracking-wider text-white transition-colors"
              >
                Return to Overview
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="space-y-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800/40 text-[11px] font-mono text-emerald-400 uppercase tracking-wider mb-2">
                <Video className="w-3.5 h-3.5" />
                Telehealth Virtual Office
              </div>
              <h2 id="booking-dialog-title" className="font-serif text-2xl font-bold text-white">
                Schedule a Consultation
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Complimentary 15-minute intake call to discuss your goals and therapeutic fit.
              </p>
            </div>

            {/* Modality Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Select Therapy Focus
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'individual', label: 'Individual' },
                  { id: 'couples', label: 'Couples' },
                  { id: 'group', label: 'Group' },
                ].map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setSelectedModality(item.id)}
                    className={`py-2 px-3 rounded-lg text-xs font-medium border text-center transition-all cursor-pointer ${
                      selectedModality === item.id
                        ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300 shadow-sm'
                        : 'bg-[#080d0a] border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Preferred Time Window */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Select Preferred Slot
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {['Tomorrow • 10:00 AM EST', 'Tomorrow • 2:30 PM EST', 'Friday • 11:15 AM EST', 'Friday • 4:00 PM EST'].map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    onClick={() => setSelectedTime(slot)}
                    className={`p-2.5 rounded-lg border text-left flex items-center justify-between transition-all cursor-pointer ${
                      selectedTime === slot
                        ? 'bg-red-950/40 border-red-500/60 text-white'
                        : 'bg-[#080d0a] border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    <span>{slot}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Simple Contact Input */}
            <div className="space-y-3">
              <div>
                <label htmlFor="client-email" className="block text-xs font-semibold text-zinc-400 mb-1">
                  Your Email Address
                </label>
                <input
                  id="client-email"
                  type="email"
                  required
                  placeholder="name@domain.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#080d0a] border border-zinc-800 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Security Guarantee */}
            <div className="flex items-center gap-2 text-[11px] text-zinc-400 bg-[#070c09] p-2.5 rounded-lg border border-emerald-950">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Encrypted via HIPAA compliant telehealth protocols. Never shared.</span>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs font-medium text-zinc-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 shadow-md shadow-red-950 transition-all cursor-pointer"
              >
                Confirm Consultation
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
