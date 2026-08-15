import React from 'react';
import {
  GraduationCap,
  Award,
  BookOpen,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { educationList, certifications } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Education & Verified Certifications
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-2">
            Academic achievements, coursework in Artificial Intelligence & Machine Learning, and specialized technical certifications.
          </p>
        </div>

        {/* 2-Column Split: Education on Left, Certifications on Right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
          {/* Left Column: Education Degrees (7 cols) */}
          <div className="md:col-span-7 space-y-4">
            <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2 px-1">
              <GraduationCap className="w-4 h-4 text-blue-500" />
              <span>Formal Education History</span>
            </div>

            <div className="space-y-4">
              {educationList.map((edu) => (
                <div
                  key={edu.id}
                  className="p-6 rounded-[2rem] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs bento-card-hover space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base sm:text-lg font-display font-bold text-zinc-900 dark:text-zinc-100">
                        {edu.degree}
                      </h4>
                      <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {edu.field}
                      </p>
                      <p className="text-xs text-zinc-500 font-medium mt-0.5">
                        {edu.institution} • {edu.location}
                      </p>
                    </div>

                    <div className="flex flex-row sm:flex-col items-start sm:items-end justify-between gap-1">
                      <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                        {edu.score}
                      </span>
                      <span className="text-[11px] text-zinc-500 font-mono font-medium">
                        {edu.year}
                      </span>
                    </div>
                  </div>

                  {edu.description && (
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {edu.description}
                    </p>
                  )}

                  {edu.highlights && edu.highlights.length > 0 && (
                    <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 space-y-1">
                      {edu.highlights.map((item, i) => (
                        <div
                          key={i}
                          className="text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Certifications & Accomplishments (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2 px-1">
              <Award className="w-4 h-4 text-blue-500" />
              <span>Certifications & Verified Credentials</span>
            </div>

            <div className="space-y-4">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="p-5 rounded-[2rem] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs bento-card-hover space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                        <h4 className="font-display font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">
                          {cert.title}
                        </h4>
                      </div>
                      <p className="text-xs text-zinc-500 font-medium pl-5.5">
                        Issued by <strong className="text-zinc-700 dark:text-zinc-300">{cert.issuer}</strong>
                      </p>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 shrink-0">
                      {cert.issueDate}
                    </span>
                  </div>

                  <div className="pl-5.5 space-y-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                      Key Competencies Verified:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {cert.skillsGained.map((sk) => (
                        <span
                          key={sk}
                          className="px-2 py-0.5 text-[10px] font-mono font-medium rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200/60 dark:border-zinc-700/60"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {/* Academic Distinction Bento Box */}
              <div className="p-5 rounded-[2rem] bg-zinc-900 text-white border border-zinc-800 space-y-2">
                <div className="flex items-center gap-2 text-zinc-100 font-bold text-xs">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Academic Honors & Distinction</span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Consistently maintained a First Class academic record across Secondary (82%), Pre-University (81%), and B.E. AI & ML (7.5 CGPA). Successfully contributed to national research capstones and industry internships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
