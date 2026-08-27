import React from 'react';
import { TherapyService } from '../types';
import { X, CheckCircle2, Video, Calendar, Sparkles, Clock, ShieldCheck, ArrowRight } from 'lucide-react';

interface ServiceModalProps {
  service: TherapyService | null;
  onClose: () => void;
  onBook: (serviceId: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, onBook }) => {
  if (!service) return null;

  return (
    <div 
      id="service-detail-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl bg-[#0e1410] border border-emerald-900/50 rounded-2xl p-6 sm:p-8 shadow-2xl text-zinc-100 my-8 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle glowing ambient accent in corner */}
        <div className={`absolute -right-16 -top-16 w-48 h-48 rounded-full blur-3xl pointer-events-none ${
          service.category === 'couples' ? 'bg-red-600/20' : 'bg-emerald-600/20'
        }`} />

        {/* Close Button */}
        <button
          id="close-service-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Tag */}
        <div className="flex items-center gap-2 mb-3">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
            service.category === 'couples'
              ? 'bg-red-950/80 text-red-400 border border-red-800/40'
              : 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40'
          }`}>
            <Sparkles className="w-3.5 h-3.5" />
            Clinical Focus Area
          </span>
          <span className="text-xs text-zinc-400">100% Online Telehealth</span>
        </div>

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight mb-2">
          {service.title} Counseling
        </h2>

        {/* Screenshot Tagline Highlight */}
        <p className="text-base sm:text-lg text-emerald-300/90 font-medium italic border-l-2 border-emerald-500 pl-3 my-3">
          "{service.screenshotTagline}"
        </p>

        <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6">
          {service.description}
        </p>

        {/* Key Attributes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 p-4 rounded-xl bg-black/40 border border-zinc-800/80 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5 text-zinc-300">
            <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
            <span><strong>Duration:</strong> {service.sessionDuration}</span>
          </div>
          <div className="flex items-center gap-2.5 text-zinc-300">
            <Video className="w-4 h-4 text-emerald-400 shrink-0" />
            <span><strong>Format:</strong> Virtual HD Video</span>
          </div>
          <div className="flex items-center gap-2.5 text-zinc-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span><strong>Security:</strong> HIPAA-Compliant Portal</span>
          </div>
          <div className="flex items-center gap-2.5 text-zinc-300">
            <Calendar className="w-4 h-4 text-emerald-400 shrink-0" />
            <span><strong>Rate:</strong> {service.rate} (Superbills provided)</span>
          </div>
        </div>

        {/* Clinical Modalities Used */}
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2.5">
            Evidence-Based Modalities
          </h3>
          <div className="flex flex-wrap gap-2">
            {service.modalities.map((mod, idx) => (
              <span 
                key={idx}
                className="px-2.5 py-1 text-xs rounded-md bg-emerald-950/40 text-emerald-300 border border-emerald-800/30"
              >
                {mod}
              </span>
            ))}
          </div>
        </div>

        {/* Ideal For & Key Outcomes */}
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2.5">
            What We Address In This Container
          </h3>
          <ul className="grid grid-cols-1 gap-2">
            {service.idealFor.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-zinc-800">
          <div className="text-xs text-zinc-400 text-center sm:text-left">
            Free 15-minute consultation available before commitment
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-1/2 sm:w-auto px-4 py-2.5 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-800/60 hover:bg-zinc-800 rounded-lg transition-colors"
            >
              Back
            </button>
            <button
              id={`book-${service.id}-confirm-btn`}
              onClick={() => {
                onClose();
                onBook(service.id);
              }}
              className="w-1/2 sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-red-600 hover:bg-red-500 active:bg-red-700 rounded-lg transition-all shadow-lg shadow-red-950/50"
            >
              <span>Book Calendar</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
