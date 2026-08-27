import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/therapyData';
import { ServiceCategory } from '../types';
import { Star, MessageSquareQuote, HeartHandshake, User, Users } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | ServiceCategory>('all');

  const filteredTestimonials = filter === 'all'
    ? TESTIMONIALS
    : TESTIMONIALS.filter((t) => t.category === filter);

  return (
    <section 
      id="testimonials-section"
      className="relative bg-[#070b09] py-20 px-4 sm:px-6 lg:px-8 border-t border-zinc-900 text-zinc-100"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 mb-3">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            Client Transformations
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Stories of Grounded Resilience
          </h2>
          <p className="mt-3 text-sm text-zinc-400">
            Real experiences from clients who dared to dig beneath the surface and cultivate lasting healing.
          </p>

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setFilter('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === 'all'
                  ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-500'
                  : 'bg-black/40 text-zinc-400 border border-zinc-800 hover:border-zinc-700'
              }`}
            >
              All Pathways
            </button>
            <button
              onClick={() => setFilter('individual')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
                filter === 'individual'
                  ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-500'
                  : 'bg-black/40 text-zinc-400 border border-zinc-800 hover:border-zinc-700'
              }`}
            >
              <User className="w-3 h-3 text-emerald-400" />
              <span>Individual</span>
            </button>
            <button
              onClick={() => setFilter('couples')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
                filter === 'couples'
                  ? 'bg-red-900/60 text-red-300 border border-red-500'
                  : 'bg-black/40 text-zinc-400 border border-zinc-800 hover:border-zinc-700'
              }`}
            >
              <HeartHandshake className="w-3 h-3 text-red-400" />
              <span>Couples & Marriage</span>
            </button>
            <button
              onClick={() => setFilter('group')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
                filter === 'group'
                  ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-500'
                  : 'bg-black/40 text-zinc-400 border border-zinc-800 hover:border-zinc-700'
              }`}
            >
              <Users className="w-3 h-3 text-emerald-400" />
              <span>Group Cohorts</span>
            </button>
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTestimonials.map((t) => (
            <div
              key={t.id}
              className="p-6 sm:p-8 rounded-2xl bg-[#0c120f] border border-emerald-950/80 hover:border-emerald-800/60 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-red-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-red-500 text-red-500" />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-900/50">
                    {t.duration}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-zinc-200 italic leading-relaxed mb-6 font-serif">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">{t.clientName}</div>
                  <div className="text-[11px] text-zinc-400">{t.outcome}</div>
                </div>
                <span className="text-xs text-zinc-500 uppercase font-mono">Verified Client</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
