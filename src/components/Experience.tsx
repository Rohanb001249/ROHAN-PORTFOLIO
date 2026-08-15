import React from 'react';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  Layers,
  Award,
} from 'lucide-react';
import { experiences } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Journey</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Professional Experience & Internships
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-2">
            Hands-on engineering contributions across production mobile systems and AI/ML research pipelines.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative border-l-2 border-zinc-200 dark:border-zinc-800 ml-4 sm:ml-32 space-y-8">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative pl-6 sm:pl-8 group">
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[9px] top-4 w-4 h-4 rounded-full bg-blue-600 border-4 border-white dark:border-zinc-950 shadow-xs group-hover:scale-125 transition-transform" />

              {/* Date Box on Desktop (Positioned to the left) */}
              <div className="hidden sm:block absolute -left-36 top-3.5 w-28 text-right">
                <span className="text-[10px] font-mono font-bold text-blue-500 bg-blue-600/10 px-2.5 py-1 rounded-full border border-blue-500/20">
                  {exp.period}
                </span>
              </div>

              {/* Main Bento Card */}
              <div className="p-6 sm:p-7 rounded-[2rem] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs bento-card-hover space-y-4">
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg sm:text-xl font-display font-bold text-zinc-900 dark:text-zinc-100">
                        {exp.role}
                      </h3>
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                        {exp.type}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 mt-1">
                      <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                        {exp.company}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-rose-500" />
                        {exp.location}
                      </span>
                      <span className="sm:hidden">•</span>
                      <span className="sm:hidden flex items-center gap-1 text-blue-500 font-mono font-semibold">
                        <Calendar className="w-3 h-3" />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  {exp.projectAssociated && (
                    <div className="text-xs font-semibold px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 w-fit">
                      Project: <strong className="text-blue-500">{exp.projectAssociated}</strong>
                    </div>
                  )}
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                  {exp.summary}
                </p>

                {/* Responsibilities List */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                    Core Technical Responsibilities:
                  </h4>
                  <ul className="space-y-1.5">
                    {exp.responsibilities.map((resp, i) => (
                      <li
                        key={i}
                        className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Measurable Impact Section */}
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Delivered Impact:</span>
                  </div>
                  <ul className="space-y-1">
                    {exp.impacts.map((imp, i) => (
                      <li
                        key={i}
                        className="text-xs text-zinc-700 dark:text-zinc-300 flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                        <span>{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Pills */}
                <div className="pt-2 flex flex-wrap gap-1">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[10px] font-mono font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200/60 dark:border-zinc-700/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
