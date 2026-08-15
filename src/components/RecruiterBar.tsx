import React, { useState } from 'react';
import { Filter, Check, Copy, Sparkles, Briefcase, Zap } from 'lucide-react';
import { recruiterFilters, atsKeywords } from '../data/portfolioData';

interface RecruiterBarProps {
  selectedFilter: string;
  onSelectFilter: (filterId: string) => void;
}

export const RecruiterBar: React.FC<RecruiterBarProps> = ({
  selectedFilter,
  onSelectFilter,
}) => {
  const [copiedPitch, setCopiedPitch] = useState(false);
  const [showKeywords, setShowKeywords] = useState(false);

  const activeFilterObj =
    recruiterFilters.find((f) => f.id === selectedFilter) || recruiterFilters[0];

  const handleCopyPitch = () => {
    const pitch = `Rohan B | AI/ML Engineer & Software Developer (2026 Batch, MVJCE, CGPA: 7.5). Hands-on with NLP (BERT/RoBERTa), Android Mobile (Kotlin & Firebase), and Python/Java systems. Portfolio & Contact: rohanb001249@gmail.com | +91 7619308533 | linkedin.com/in/Rohanb001249`;
    navigator.clipboard.writeText(pitch);
    setCopiedPitch(true);
    setTimeout(() => setCopiedPitch(false), 2200);
  };

  return (
    <section
      id="recruiter-toolkit"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3"
    >
      <div className="p-4 sm:p-6 rounded-[2rem] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs bento-card-hover">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Left Title & Description */}
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1 rounded-lg bg-blue-600 text-white">
                <Filter className="w-3.5 h-3.5" />
              </span>
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                Recruiter Role Filter
              </h2>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                ATS OPTIMIZED
              </span>
            </div>
            <p className="text-xs text-zinc-700 dark:text-zinc-300">
              {activeFilterObj.description}
            </p>
          </div>

          {/* Center Role Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            {recruiterFilters.map((filter) => {
              const isSelected = selectedFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  id={`recruiter-filter-${filter.id}`}
                  onClick={() => onSelectFilter(filter.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-150 ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* Right Action: Copy Pitch & Toggle ATS Cloud */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              id="recruiter-toggle-keywords-btn"
              onClick={() => setShowKeywords(!showKeywords)}
              className="px-3 py-1.5 rounded-full text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:text-blue-500 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 transition-colors"
            >
              {showKeywords ? 'Hide ATS Tags' : 'ATS Tags (25+)'}
            </button>

            <button
              type="button"
              id="recruiter-copy-pitch-btn"
              onClick={handleCopyPitch}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-500 dark:hover:text-white shadow-xs transition-all active:scale-95"
            >
              {copiedPitch ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Summary Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Blurb</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Expandable ATS Keywords Cloud */}
        {showKeywords && (
          <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                Enterprise ATS Keyword Index:
              </span>
              <span className="text-[10px] text-zinc-500">
                100% Parsable Resume Format
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {atsKeywords.map((kw) => (
                <span
                  key={kw}
                  className="px-2 py-0.5 text-[11px] rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 font-mono"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
