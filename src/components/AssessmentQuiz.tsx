import React, { useState } from 'react';
import { ASSESSMENT_QUESTIONS, THERAPY_SERVICES } from '../data/therapyData';
import { ServiceCategory } from '../types';
import { Sparkles, ArrowRight, RotateCcw, Check, HeartHandshake, User, Users, Calendar } from 'lucide-react';

interface AssessmentQuizProps {
  onSelectServiceAndBook: (serviceId: string) => void;
}

export const AssessmentQuiz: React.FC<AssessmentQuizProps> = ({ onSelectServiceAndBook }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<ServiceCategory | null>(null);

  const handleSelectOption = (optionIndex: number) => {
    const updated = [...selectedAnswers];
    updated[currentStep] = optionIndex;
    setSelectedAnswers(updated);

    if (currentStep < ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate scores
      const scores: Record<ServiceCategory, number> = {
        individual: 0,
        couples: 0,
        group: 0
      };

      updated.forEach((choiceIdx, qIdx) => {
        const question = ASSESSMENT_QUESTIONS[qIdx];
        const opt = question.options[choiceIdx];
        if (opt) {
          scores.individual += opt.scoreWeight.individual;
          scores.couples += opt.scoreWeight.couples;
          scores.group += opt.scoreWeight.group;
        }
      });

      let winner: ServiceCategory = 'individual';
      let maxScore = -1;
      (Object.keys(scores) as ServiceCategory[]).forEach((cat) => {
        if (scores[cat] > maxScore) {
          maxScore = scores[cat];
          winner = cat;
        }
      });

      setResult(winner);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setSelectedAnswers([]);
    setResult(null);
  };

  const recommendedService = result ? THERAPY_SERVICES.find((s) => s.category === result) : null;

  return (
    <section 
      id="root-assessment-section"
      className="relative bg-[#070b09] py-20 px-4 sm:px-6 lg:px-8 border-t border-zinc-900 text-zinc-100"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Path Finder
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Find Your Healing Root System
          </h2>
          <p className="mt-3 text-sm text-zinc-400 max-w-xl mx-auto">
            Answer 3 quick reflective questions to discover whether Individual, Couples, or Group psychotherapy aligns with your current season.
          </p>
        </div>

        <div className="bg-[#0c120f] border border-emerald-950 rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {/* Progress bar */}
          {!result && (
            <div className="mb-8">
              <div className="flex items-center justify-between text-xs text-zinc-400 font-mono mb-2">
                <span>Step {currentStep + 1} of {ASSESSMENT_QUESTIONS.length}</span>
                <span>{Math.round(((currentStep) / ASSESSMENT_QUESTIONS.length) * 100)}% Complete</span>
              </div>
              <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-red-500 transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / ASSESSMENT_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Active Question */}
          {!result ? (
            <div>
              <h3 className="text-lg sm:text-2xl font-serif font-bold text-white mb-6">
                {ASSESSMENT_QUESTIONS[currentStep].prompt}
              </h3>

              <div className="space-y-3">
                {ASSESSMENT_QUESTIONS[currentStep].options.map((option, oIdx) => (
                  <button
                    key={oIdx}
                    onClick={() => handleSelectOption(oIdx)}
                    className="w-full text-left p-4 sm:p-5 rounded-xl bg-black/40 hover:bg-[#121c17] border border-zinc-800 hover:border-emerald-600/80 transition-all cursor-pointer flex items-start justify-between gap-4 group"
                  >
                    <div>
                      <div className="text-sm sm:text-base font-semibold text-zinc-200 group-hover:text-emerald-300">
                        {option.label}
                      </div>
                      <div className="text-xs text-zinc-400 mt-1">
                        {option.description}
                      </div>
                    </div>
                    <div className="w-6 h-6 rounded-full border border-zinc-700 group-hover:border-emerald-500 group-hover:bg-emerald-900/40 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-emerald-300" />
                    </div>
                  </button>
                ))}
              </div>

              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="mt-6 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  &larr; Previous Question
                </button>
              )}
            </div>
          ) : (
            /* Result Screen */
            <div className="text-center py-4 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-2xl mx-auto mb-4 bg-gradient-to-br from-emerald-800 to-black border border-emerald-500/60 flex items-center justify-center shadow-lg shadow-emerald-950">
                {result === 'individual' && <User className="w-8 h-8 text-emerald-300" />}
                {result === 'couples' && <HeartHandshake className="w-8 h-8 text-red-400" />}
                {result === 'group' && <Users className="w-8 h-8 text-emerald-300" />}
              </div>

              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold">
                Your Recommended Growth Root
              </span>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1 mb-2">
                {recommendedService?.title} Counseling
              </h3>

              <p className="text-emerald-300/90 italic text-sm sm:text-base max-w-lg mx-auto mb-4">
                "{recommendedService?.screenshotTagline}"
              </p>

              <p className="text-xs sm:text-sm text-zinc-300 max-w-xl mx-auto mb-8 leading-relaxed">
                Based on your reflections, your nervous system will thrive most in this container. 
                You can immediately review our available calendar slots and book a complimentary 15-minute consultation.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl text-xs font-medium text-zinc-400 hover:text-white bg-black/60 border border-zinc-800 flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake Assessment</span>
                </button>

                <button
                  id="assessment-book-recommended-btn"
                  onClick={() => onSelectServiceAndBook(result)}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-500 active:bg-red-700 shadow-xl shadow-red-950/60 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book {recommendedService?.title} Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
