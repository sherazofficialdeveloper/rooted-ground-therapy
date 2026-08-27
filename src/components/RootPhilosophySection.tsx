import React, { useState } from 'react';
import { Layers, ShieldCheck, Heart, Brain, RefreshCw, Compass } from 'lucide-react';

export const RootPhilosophySection: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<'leaves' | 'trunk' | 'roots' | 'mycelium'>('roots');

  return (
    <section 
      id="root-philosophy-section"
      className="relative bg-[#090e0b] py-20 px-4 sm:px-6 lg:px-8 border-t border-zinc-900 overflow-hidden text-zinc-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 mb-3">
            <Compass className="w-3.5 h-3.5" />
            The Biological Blueprint of Healing
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
            Why Healing Happens at the Roots
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
            When a tree's leaves wilt or branches fracture in a storm, a botanist does not simply paint the leaves green. 
            They examine the soil, test the moisture, and nourish the root system. Psychotherapy works exactly the same way.
          </p>
        </div>

        {/* Interactive Root Strata Diagram */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive Layer Selectors */}
          <div className="lg:col-span-5 space-y-3">
            <button
              onClick={() => setActiveLayer('leaves')}
              className={`w-full p-4 rounded-xl text-left transition-all border flex items-start gap-4 ${
                activeLayer === 'leaves'
                  ? 'bg-[#121c17] border-emerald-500 shadow-lg shadow-emerald-950/60'
                  : 'bg-[#0b100d] border-zinc-800/80 hover:border-zinc-700'
              }`}
            >
              <div className={`p-2.5 rounded-lg shrink-0 ${activeLayer === 'leaves' ? 'bg-emerald-900/60 text-emerald-300' : 'bg-black/50 text-zinc-500'}`}>
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-white">1. Surface Symptoms (The Canopy)</h3>
                  <span className="text-[11px] font-mono text-zinc-400 uppercase">Visible Level</span>
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  Chronic anxiety, panic attacks, explosive couple arguments, brain fog, and chronic fatigue.
                </p>
              </div>
            </button>

            <button
              onClick={() => setActiveLayer('trunk')}
              className={`w-full p-4 rounded-xl text-left transition-all border flex items-start gap-4 ${
                activeLayer === 'trunk'
                  ? 'bg-[#121c17] border-emerald-500 shadow-lg shadow-emerald-950/60'
                  : 'bg-[#0b100d] border-zinc-800/80 hover:border-zinc-700'
              }`}
            >
              <div className={`p-2.5 rounded-lg shrink-0 ${activeLayer === 'trunk' ? 'bg-emerald-900/60 text-emerald-300' : 'bg-black/50 text-zinc-500'}`}>
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-white">2. Nervous System & Habits (The Trunk)</h3>
                  <span className="text-[11px] font-mono text-zinc-400 uppercase">Structural Core</span>
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  Fight-or-flight activation, dorsal vagal shutdown, defensive communication, and emotional coping scripts.
                </p>
              </div>
            </button>

            <button
              onClick={() => setActiveLayer('roots')}
              className={`w-full p-4 rounded-xl text-left transition-all border flex items-start gap-4 ${
                activeLayer === 'roots'
                  ? 'bg-[#1c1214] border-red-500 shadow-lg shadow-red-950/60'
                  : 'bg-[#0b100d] border-zinc-800/80 hover:border-zinc-700'
              }`}
            >
              <div className={`p-2.5 rounded-lg shrink-0 ${activeLayer === 'roots' ? 'bg-red-900/60 text-red-300' : 'bg-black/50 text-zinc-500'}`}>
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-white">3. Attachment & Schemas (The Taproots)</h3>
                  <span className="text-[11px] font-mono text-red-400 uppercase font-bold">Deep Healing Zone</span>
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  Childhood attachment blueprints, fear of abandonment, core shame beliefs, and unprocessed developmental grief.
                </p>
              </div>
            </button>

            <button
              onClick={() => setActiveLayer('mycelium')}
              className={`w-full p-4 rounded-xl text-left transition-all border flex items-start gap-4 ${
                activeLayer === 'mycelium'
                  ? 'bg-[#121c17] border-emerald-500 shadow-lg shadow-emerald-950/60'
                  : 'bg-[#0b100d] border-zinc-800/80 hover:border-zinc-700'
              }`}
            >
              <div className={`p-2.5 rounded-lg shrink-0 ${activeLayer === 'mycelium' ? 'bg-emerald-900/60 text-emerald-300' : 'bg-black/50 text-zinc-500'}`}>
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-white">4. Community & Environment (The Mycelium)</h3>
                  <span className="text-[11px] font-mono text-zinc-400 uppercase">Interconnected Web</span>
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  Marital ecosystem, group validation, intergenerational resilience, and therapeutic alliance.
                </p>
              </div>
            </button>
          </div>

          {/* Right: Dynamic Clinical Insight Card */}
          <div className="lg:col-span-7 bg-[#0b120e] border border-emerald-900/50 rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="text-xs font-mono tracking-widest text-emerald-400 uppercase mb-2">
                Clinical Translation
              </div>

              {activeLayer === 'leaves' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <h3 className="text-2xl font-serif font-bold text-white">
                    What Most People Try: Trimming the Leaves
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Most people come to therapy exhausted from trying to "fix" their thoughts with willpower or distraction. 
                    While symptom reduction matters, simply putting a cognitive band-aid on anxiety without examining its biological root causes guarantees the symptom returns in another form.
                  </p>
                  <div className="p-4 rounded-xl bg-black/40 border border-zinc-800 text-xs text-zinc-300">
                    <strong className="text-emerald-300 block mb-1">Our Approach:</strong>
                    We validate your surface pain, but quickly equip you to trace the neurological branch down into the body where the tension was first stored.
                  </div>
                </div>
              )}

              {activeLayer === 'trunk' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <h3 className="text-2xl font-serif font-bold text-white">
                    Rewiring the Nervous System Conduit
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Your nervous system is the trunk through which all emotional nutrients travel. When trauma or chronic relationship stress locks your body in hypervigilance, you cannot think clearly or communicate lovingly.
                  </p>
                  <div className="p-4 rounded-xl bg-black/40 border border-zinc-800 text-xs text-zinc-300">
                    <strong className="text-emerald-300 block mb-1">Somatic Integration:</strong>
                    We teach you vagal toning, somatic grounding, and real-time de-escalation so your brain and body feel safe enough to heal.
                  </div>
                </div>
              )}

              {activeLayer === 'roots' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <h3 className="text-2xl font-serif font-bold text-white">
                    The Subterranean Taproots of Identity & Intimacy
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Deep beneath conscious awareness lie your attachment patterns (anxious, avoidant, disorganized) formed in early relationship soil. In individual therapy, we heal these core fractures. In couples therapy, we untangle the knots where two root systems collide.
                  </p>
                  <div className="p-4 rounded-xl bg-red-950/30 border border-red-800/40 text-xs text-zinc-300">
                    <strong className="text-red-300 block mb-1">Targeted Modalities:</strong>
                    Emotionally Focused Therapy (EFT), Internal Family Systems (IFS), and Somatic Experiencing to permanently resolve root trauma.
                  </div>
                </div>
              )}

              {activeLayer === 'mycelium' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <h3 className="text-2xl font-serif font-bold text-white">
                    No Tree Survives Alone: The Mycelial Web
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    In ancient old-growth forests, trees communicate and share sugar, water, and warnings through subterranean fungal mycelium networks. Human healing requires the exact same relational ecosystem.
                  </p>
                  <div className="p-4 rounded-xl bg-black/40 border border-zinc-800 text-xs text-zinc-300">
                    <strong className="text-emerald-300 block mb-1">Group & Marriage Power:</strong>
                    Through our Group cohorts and Couples sessions, you step out of defensive isolation into an enriched ecosystem of mutual support.
                  </div>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-zinc-800/80 flex items-center justify-between">
                <div className="text-xs text-zinc-400">
                  Grounded in evidence-based neurobiology & attachment science
                </div>
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Clinical Efficacy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
