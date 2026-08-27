import React, { useState } from 'react';
import { X, Calendar as CalendarIcon, Clock, Video, CheckCircle2, User, HeartHandshake, Users, Shield, ArrowRight, Download, ExternalLink } from 'lucide-react';
import { THERAPY_SERVICES, AVAILABLE_TIME_SLOTS } from '../data/therapyData';
import { BookingDetails } from '../types';

interface BookingCalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

export const BookingCalendarModal: React.FC<BookingCalendarModalProps> = ({
  isOpen,
  onClose,
  initialServiceId = 'individual'
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(initialServiceId);
  const [selectedDate, setSelectedDate] = useState<string>('2026-09-02');
  const [selectedTime, setSelectedTime] = useState<string>(AVAILABLE_TIME_SLOTS[1]);
  const [timeZone, setTimeZone] = useState<string>('Eastern Time (EST)');
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    sessionType: 'online_video' as 'online_video' | 'phone',
    primaryConcern: '',
    stateOfResidence: 'California'
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);
  const [bookedDetails, setBookedDetails] = useState<BookingDetails | null>(null);

  if (!isOpen) return null;

  // Generate next 10 selectable dates
  const dates = [
    { label: 'Wed, Sep 2', value: '2026-09-02', available: true },
    { label: 'Thu, Sep 3', value: '2026-09-03', available: true },
    { label: 'Fri, Sep 4', value: '2026-09-04', available: true },
    { label: 'Mon, Sep 7', value: '2026-09-07', available: true },
    { label: 'Tue, Sep 8', value: '2026-09-08', available: true },
    { label: 'Wed, Sep 9', value: '2026-09-09', available: true },
    { label: 'Thu, Sep 10', value: '2026-09-10', available: true },
    { label: 'Fri, Sep 11', value: '2026-09-11', available: true }
  ];

  const currentService = THERAPY_SERVICES.find((s) => s.id === selectedServiceId) || THERAPY_SERVICES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.clientName || !formData.clientEmail) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setBookedDetails({
        serviceId: selectedServiceId,
        serviceName: currentService.title + ' Counseling',
        date: selectedDate,
        timeSlot: selectedTime,
        clientName: formData.clientName,
        clientEmail: formData.clientEmail,
        clientPhone: formData.clientPhone,
        sessionType: formData.sessionType,
        isFirstTime: true,
        primaryConcern: formData.primaryConcern,
        stateOfResidence: formData.stateOfResidence
      });
      setIsConfirmed(true);
    }, 600);
  };

  const getGoogleCalendarUrl = () => {
    const title = encodeURIComponent(`Rooted Ground Therapy - ${currentService.title} Consultation`);
    const details = encodeURIComponent(
      `100% Confidential Telehealth Session with Rooted Ground Therapy.\nService: ${currentService.title} Counseling\nClient: ${formData.clientName}\nSecure Telehealth Link: https://meet.rootedground.clinic/session-vault`
    );
    const location = encodeURIComponent('HIPAA Encrypted Virtual Telehealth Room');
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
  };

  const handleDownloadICS = () => {
    const icsData = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Rooted Ground Therapy//Telehealth Booking//EN
BEGIN:VEVENT
SUMMARY:Rooted Ground Therapy - ${currentService.title} Consultation
DESCRIPTION:Confidential Telehealth Session with Dr. Marcus Vance, LMFT
LOCATION:Secure Telehealth Video Room
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `therapy-consultation-${selectedDate}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div 
      id="booking-calendar-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-3xl bg-[#0b120e] border border-emerald-900/60 rounded-2xl shadow-2xl text-zinc-100 overflow-hidden my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 bg-[#070b09] border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-950/80 border border-red-800/60 flex items-center justify-center text-red-400">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-white leading-tight">
                {isConfirmed ? 'Session Scheduled' : 'Schedule Your Online Consultation'}
              </h3>
              <p className="text-xs text-zinc-400">
                Complimentary 15-minute phone or video fit consultation
              </p>
            </div>
          </div>
          <button
            id="close-booking-modal-btn"
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        {!isConfirmed ? (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-6">
            {/* Step 1: Select Therapy Container */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2 font-semibold">
                1. Select Therapy Service
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {THERAPY_SERVICES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedServiceId(s.id)}
                    className={`p-3 rounded-xl border text-left transition-all flex items-center gap-2.5 cursor-pointer ${
                      selectedServiceId === s.id
                        ? 'bg-red-950/40 border-red-500 text-white shadow-md shadow-red-950/50'
                        : 'bg-black/40 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    {s.category === 'individual' && <User className="w-4 h-4 text-emerald-400 shrink-0" />}
                    {s.category === 'couples' && <HeartHandshake className="w-4 h-4 text-red-400 shrink-0" />}
                    {s.category === 'group' && <Users className="w-4 h-4 text-emerald-400 shrink-0" />}
                    <div>
                      <div className="text-xs font-bold">{s.title} Counseling</div>
                      <div className="text-[10px] text-zinc-400">{s.sessionDuration}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Date & Time Picker */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Select Date */}
              <div className="md:col-span-6">
                <label className="block text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2 font-semibold flex items-center justify-between">
                  <span>2. Select Date</span>
                  <span className="text-[10px] text-zinc-500 font-sans">Pacific / Eastern</span>
                </label>
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                  {dates.map((d) => (
                    <button
                      key={d.value}
                      type="button"
                      onClick={() => setSelectedDate(d.value)}
                      className={`p-2.5 rounded-lg text-xs font-medium border text-center transition-all cursor-pointer ${
                        selectedDate === d.value
                          ? 'bg-emerald-950 border-emerald-500 text-emerald-300 shadow-sm'
                          : 'bg-black/30 border-zinc-800/80 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Select Time Slot */}
              <div className="md:col-span-6">
                <label className="block text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2 font-semibold">
                  3. Select Time Slot
                </label>
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                  {AVAILABLE_TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`p-2.5 rounded-lg text-xs font-medium border text-center transition-all cursor-pointer ${
                        selectedTime === slot
                          ? 'bg-red-950/80 border-red-500 text-white font-bold'
                          : 'bg-black/30 border-zinc-800/80 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      <Clock className="w-3 h-3 inline mr-1 opacity-70" />
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3: Client Details */}
            <div className="space-y-4 pt-2 border-t border-zinc-800/80">
              <label className="block text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                4. Your Confidential Details
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Sarah Jenkins"
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-zinc-700 focus:border-emerald-500 focus:outline-none text-xs sm:text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@example.com"
                    value={formData.clientEmail}
                    onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-zinc-700 focus:border-emerald-500 focus:outline-none text-xs sm:text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="(555) 000-0000"
                    value={formData.clientPhone}
                    onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-zinc-700 focus:border-emerald-500 focus:outline-none text-xs sm:text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Session Mode</label>
                  <select
                    value={formData.sessionType}
                    onChange={(e) => setFormData({ ...formData, sessionType: e.target.value as 'online_video' | 'phone' })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-zinc-700 focus:border-emerald-500 focus:outline-none text-xs sm:text-sm text-white"
                  >
                    <option value="online_video">Encrypted Telehealth Video (Recommended)</option>
                    <option value="phone">Private Phone Call</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-zinc-300 mb-1">
                  What brings you to therapy at this moment? (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Share any specific goals, struggles, or questions for Dr. Vance..."
                  value={formData.primaryConcern}
                  onChange={(e) => setFormData({ ...formData, primaryConcern: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-zinc-700 focus:border-emerald-500 focus:outline-none text-xs sm:text-sm text-white resize-none"
                />
              </div>
            </div>

            {/* Privacy notice and Submit button */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-zinc-800">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% HIPAA Confidential • No Spam Guarantee</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-500 active:bg-red-700 disabled:opacity-50 transition-all shadow-xl shadow-red-950/60 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Syncing Calendar...</span>
                ) : (
                  <>
                    <span>Confirm Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* Confirmation Screen */
          <div className="p-6 sm:p-10 text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500/60 mx-auto flex items-center justify-center text-emerald-400 shadow-xl shadow-emerald-950">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div>
              <h3 className="text-2xl font-serif font-bold text-white">
                Your Consultation is Confirmed!
              </h3>
              <p className="text-sm text-zinc-300 mt-1">
                We sent a calendar invitation and private telehealth link to <strong className="text-emerald-400">{bookedDetails?.clientEmail}</strong>.
              </p>
            </div>

            {/* Booking Summary Box */}
            <div className="max-w-md mx-auto p-4 rounded-xl bg-black/60 border border-emerald-900/50 text-left text-xs space-y-2 text-zinc-300">
              <div className="flex justify-between py-1 border-b border-zinc-800">
                <span className="text-zinc-400">Clinical Focus:</span>
                <span className="font-semibold text-white">{bookedDetails?.serviceName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-800">
                <span className="text-zinc-400">Date & Time:</span>
                <span className="font-semibold text-emerald-300">{bookedDetails?.date} at {bookedDetails?.timeSlot}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-800">
                <span className="text-zinc-400">Session Mode:</span>
                <span className="font-semibold text-white">{bookedDetails?.sessionType === 'online_video' ? 'Virtual Video Room' : 'Phone Call'}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-zinc-400">Clinician:</span>
                <span className="font-semibold text-white">Dr. Marcus Vance, LMFT</span>
              </div>
            </div>

            {/* One-Click Add to External Calendars */}
            <div className="pt-2">
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 block mb-3 font-semibold">
                Sync with Your Personal Calendar
              </span>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={getGoogleCalendarUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-medium text-white flex items-center gap-2 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Google Calendar</span>
                </a>

                <button
                  onClick={handleDownloadICS}
                  className="px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-medium text-white flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-red-400" />
                  <span>Apple / Outlook (.ics)</span>
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-800">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl text-xs font-semibold text-zinc-300 hover:text-white bg-zinc-800/80 hover:bg-zinc-800 transition-colors"
              >
                Close & Return to Practice Website
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
