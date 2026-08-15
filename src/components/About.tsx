import React from 'react';
import {
  Brain,
  Smartphone,
  Layers,
  Globe,
  Award,
  BookOpen,
  CheckCircle2,
  Code2,
  Cpu,
  Languages,
} from 'lucide-react';
import { personalInfo, spokenLanguages, keyStats } from '../data/portfolioData';

export const About: React.FC = () => {
  const pillars = [
    {
      icon: Brain,
      title: 'Applied NLP & Deep Learning',
      description:
        'Experienced in fine-tuning contextual transformer architectures (BERT, RoBERTa) and applying tokenization, semantic extraction, and statistical scoring for automated essay and document evaluation.',
      tag: 'AI / ML Core',
    },
    {
      icon: Smartphone,
      title: 'Native Android & Cloud Sync',
      description:
        'Proficient in building clean Android applications with Kotlin, XML, Material Components, and RecyclerView. Integrated Firebase Firestore for offline caching and real-time alerts for rural communities.',
      tag: 'Mobile Systems',
    },
    {
      icon: Layers,
      title: 'Software Engineering & DBMS',
      description:
        'Solid foundation in Object-Oriented Programming (Java, Python, C++), Data Structures, Algorithms, MySQL relational schemas, and RESTful API communication for reliable application backends.',
      tag: 'Architecture',
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-3">
            <Code2 className="w-3.5 h-3.5" />
            <span>Professional Profile</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            About Rohan
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-2">
            Aspiring Software Developer & AI/ML Engineer with strong algorithmic fundamentals and production-tested mobile experience.
          </p>
        </div>

        {/* Bento Grid Split: Narrative & Engineering Focus */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
          {/* Bento Cell 1: Background & Biography (7 cols) */}
          <div className="md:col-span-7 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] p-6 sm:p-8 shadow-xs bento-card-hover space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold flex items-center gap-2">
                <Brain className="w-4 h-4 text-blue-500" />
                <span>Executive Narrative</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-400">CLASS OF 2026</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-display font-bold text-zinc-900 dark:text-zinc-100">
              Engineering Intelligent Systems & Human-Centered Mobile Tech
            </h3>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              I am an <strong className="text-zinc-900 dark:text-zinc-200">AI/ML Engineer and Software Developer</strong> pursuing my Bachelor of Engineering in Artificial Intelligence and Machine Learning at <strong className="text-zinc-900 dark:text-zinc-200">MVJ College of Engineering, Bangalore (CGPA: 7.5, 2026 Batch)</strong>.
            </p>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Through my software development internship at <strong className="text-zinc-900 dark:text-zinc-200">Mindmatrix</strong>, I engineered the <strong className="text-zinc-900 dark:text-zinc-200">Grama Vaxi</strong> mobile application in Kotlin, bridging critical healthcare and immunization gaps for rural dairy farmers with automated alert pipelines and Firebase cloud persistence.
            </p>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              As lead contributor for <strong className="text-zinc-900 dark:text-zinc-200">Autograde</strong>, my major academic project, I designed an automated essay scoring pipeline powered by fine-tuned BERT and RoBERTa models, combining deep semantic text analysis with spaCy NLP pipelines to reduce human grading latency by 85%.
            </p>

            <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Strong OOP in Python & Java</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>BERT / RoBERTa Model Tuning</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Native Android Kotlin & Material 3</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Firebase & Relational MySQL DBMS</span>
              </div>
            </div>
          </div>

          {/* Bento Cell 2: Right Stack (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            {/* Engineering Pillars Container */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] p-6 shadow-xs bento-card-hover space-y-4">
              <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                Core Engineering Pillars
              </div>

              <div className="space-y-3">
                {pillars.map((pillar, idx) => {
                  const IconComponent = pillar.icon;
                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 shrink-0">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="space-y-1 flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-display font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">
                              {pillar.title}
                            </h4>
                            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300">
                              {pillar.tag}
                            </span>
                          </div>
                          <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Multilingual Fluency Bento Box */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] p-5 shadow-xs bento-card-hover">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                  <Languages className="w-3.5 h-3.5 text-blue-500" />
                  <span>Multilingual Fluency (4)</span>
                </h4>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {spokenLanguages.map((lang) => (
                  <div
                    key={lang.language}
                    className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 text-center"
                  >
                    <div className="font-bold text-xs text-zinc-900 dark:text-zinc-100">
                      {lang.language}
                    </div>
                    <div className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 font-mono">
                      {lang.proficiency}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
