import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Download,
  Mail,
  Linkedin,
  Github,
  Phone,
  MapPin,
  Sparkles,
  Terminal,
  Brain,
  Smartphone,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  Award,
  Layers,
  Code2,
} from 'lucide-react';
import { personalInfo, socialLinks, keyStats } from '../data/portfolioData';

interface HeroProps {
  onOpenAtsResume: () => void;
  onSelectRecruiterRole?: (roleId: string) => void;
}

const ROLES = [
  'AI / ML & NLP Engineer',
  'Android Mobile Developer',
  'Python & Transformer Specialist',
  'Full-Stack Software Engineer',
];

export const Hero: React.FC<HeroProps> = ({ onOpenAtsResume }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section
      id="hero"
      className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden"
    >
      {/* Background Subtle Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-blue-600/10 dark:bg-blue-600/15 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Bento Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          {/* Bento Cell 1: Main Introduction & Executive Bio (7 cols) */}
          <div className="col-span-12 lg:col-span-7 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-xs bento-card-hover">
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-blue-600/10 blur-[80px] rounded-full pointer-events-none"></div>

            <div className="space-y-4">
              {/* Badges Row */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-blue-600/10 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-[10px] font-bold border border-blue-500/20 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  AVAILABLE FOR HIRE (2026)
                </span>
                <span className="bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-3 py-1 rounded-full text-[10px] font-bold border border-zinc-200 dark:border-zinc-700">
                  MVJCE • CGPA 7.5
                </span>
                <span className="bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-3 py-1 rounded-full text-[10px] font-bold border border-zinc-200 dark:border-zinc-700">
                  BANGALORE, INDIA
                </span>
              </div>

              {/* Headline */}
              <div className="space-y-2">
                <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-zinc-900 dark:text-zinc-100 tracking-tight leading-[1.1]">
                  Rohan B
                </h1>
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-base sm:text-xl font-display">
                  <Terminal className="w-4 h-4 shrink-0" />
                  <span key={roleIndex} className="animate-in fade-in slide-in-from-bottom-1 duration-200">
                    {ROLES[roleIndex]}
                  </span>
                </div>
              </div>

              {/* Bio description */}
              <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-xl">
                AI/ML Engineer and Software Developer specializing in <strong className="text-zinc-900 dark:text-zinc-200">Natural Language Processing (BERT/RoBERTa)</strong>, <strong className="text-zinc-900 dark:text-zinc-200">Native Android (Kotlin & Firebase)</strong>, and robust OOP system architectures.
              </p>
            </div>

            {/* CTA Buttons Row */}
            <div className="pt-6 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                id="hero-view-projects-btn"
                className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-blue-700 transition-colors shadow-sm inline-flex items-center gap-2"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                id="hero-open-resume-btn"
                onClick={onOpenAtsResume}
                className="bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black px-5 py-2.5 rounded-full text-xs font-bold hover:bg-blue-600 hover:text-white dark:hover:bg-blue-500 dark:hover:text-white transition-colors inline-flex items-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                <span>ATS Resume</span>
              </button>

              <a
                href="#contact"
                id="hero-contact-cta-btn"
                className="bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 px-4 py-2.5 rounded-full text-xs font-bold hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* Bento Cell 2: Core Expertise Meter (5 cols) */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] p-6 sm:p-7 flex flex-col justify-between shadow-xs bento-card-hover">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                  Core Technical Expertise
                </h3>
                <span className="text-[10px] text-blue-500 font-bold font-mono">BENCHMARKED</span>
              </div>

              {/* Progress meters */}
              <div className="space-y-3.5">
                <div>
                  <div className="flex justify-between text-[11px] font-semibold mb-1">
                    <span className="text-zinc-800 dark:text-zinc-200">Applied NLP & Transformers (BERT)</span>
                    <span className="text-blue-500 font-mono font-bold">95%</span>
                  </div>
                  <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full w-[95%] rounded-full"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-semibold mb-1">
                    <span className="text-zinc-800 dark:text-zinc-200">Android Mobile Dev (Kotlin / Firebase)</span>
                    <span className="text-blue-500 font-mono font-bold">90%</span>
                  </div>
                  <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full w-[90%] rounded-full"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-semibold mb-1">
                    <span className="text-zinc-800 dark:text-zinc-200">Python, Java & Algorithmic Systems</span>
                    <span className="text-blue-500 font-mono font-bold">92%</span>
                  </div>
                  <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full w-[92%] rounded-full"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-semibold mb-1">
                    <span className="text-zinc-800 dark:text-zinc-200">MySQL & Relational Database Design</span>
                    <span className="text-blue-500 font-mono font-bold">88%</span>
                  </div>
                  <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full w-[88%] rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 text-[10px] text-zinc-500 leading-tight">
              Also: spaCy, Scikit-learn, HuggingFace, Material 3, Android SDK, REST APIs, Git.
            </div>
          </div>

          {/* Bento Cell 3: Latest Featured Project (Solid Royal Blue Card - 4 cols) */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-4 bg-blue-600 rounded-[2rem] p-6 sm:p-7 flex flex-col justify-between text-white shadow-md bento-card-hover group">
            <div>
              <div className="bg-white/20 inline-block px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider mb-3">
                Featured Innovation
              </div>
              <h4 className="text-2xl sm:text-3xl font-display font-extrabold leading-tight mb-2">
                Autograde <br />NLP System
              </h4>
              <p className="text-xs text-blue-100 leading-relaxed opacity-95">
                Automated essay scoring engine powered by fine-tuned BERT & RoBERTa contextual models with spaCy linguistic extraction, cutting grading turnaround by 85%.
              </p>
            </div>

            <a
              href="#projects"
              className="inline-flex items-center justify-between text-xs font-bold mt-4 pt-3 border-t border-white/20 group-hover:text-white"
            >
              <span>Explore NLP Case Study</span>
              <div className="w-6 h-6 rounded-full border border-white/40 flex items-center justify-center group-hover:bg-white group-hover:text-blue-600 transition-all">
                →
              </div>
            </a>
          </div>

          {/* Bento Cell 4: Career Trajectory & Internships (5 cols) */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] p-6 sm:p-7 shadow-xs bento-card-hover flex flex-col justify-between">
            <h3 className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-4">
              Career Trajectory & Milestones
            </h3>

            <div className="space-y-4">
              {/* Mindmatrix Node */}
              <div className="relative pl-5 border-l border-zinc-200 dark:border-zinc-800">
                <div className="absolute -left-[5px] top-0.5 w-[9px] h-[9px] bg-blue-600 rounded-full"></div>
                <div className="text-blue-600 dark:text-blue-400 text-[10px] font-black tracking-wider mb-0.5">
                  FEB 2026 — MAY 2026
                </div>
                <div className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">
                  Android App Development Intern
                </div>
                <div className="text-zinc-500 text-[11px] mb-1">
                  Mindmatrix • Grama Vaxi Production App
                </div>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Engineered livestock vaccination tracking in Kotlin & Firebase, delivering automated alert pipelines for rural dairy farmers.
                </p>
              </div>

              {/* MVJCE Node */}
              <div className="relative pl-5 border-l border-zinc-200 dark:border-zinc-800">
                <div className="absolute -left-[5px] top-0.5 w-[9px] h-[9px] bg-zinc-400 dark:bg-zinc-700 rounded-full"></div>
                <div className="text-zinc-500 text-[10px] font-black tracking-wider mb-0.5">
                  2022 — 2026 (GRADUATING BATCH)
                </div>
                <div className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">
                  B.E. in Artificial Intelligence & ML
                </div>
                <div className="text-zinc-500 text-[11px]">
                  MVJ College of Engineering • CGPA: 7.5
                </div>
              </div>
            </div>
          </div>

          {/* Bento Cell 5: Emerald Action Box (Hire Rohan - 3 cols) */}
          <div
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="col-span-12 sm:col-span-6 lg:col-span-3 bg-emerald-500 rounded-[2rem] p-6 flex flex-col justify-center items-center text-emerald-950 text-center cursor-pointer hover:bg-emerald-400 transition-colors shadow-sm bento-card-hover"
          >
            <div className="text-[10px] uppercase font-black tracking-wider opacity-80 mb-1">
              Ready to Connect?
            </div>
            <div className="text-xl sm:text-2xl font-black font-display">
              Hire Rohan
            </div>
            <div className="text-[11px] font-semibold opacity-90 mt-2 bg-emerald-600/30 px-3 py-1 rounded-full">
              Full-Time & Internships
            </div>
          </div>

          {/* Bento Cell 6: Direct Contact Details & Links Strip (12 cols) */}
          <div className="col-span-12 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] p-5 sm:p-6 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Left Info */}
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-0.5">
                  Direct Email
                </div>
                <div className="flex items-center gap-1.5">
                  <a
                    href={`mailto:${socialLinks.email}`}
                    className="font-bold text-zinc-900 dark:text-zinc-200 hover:text-blue-500 font-mono"
                  >
                    {socialLinks.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(socialLinks.email, 'email')}
                    className="p-1 text-zinc-400 hover:text-blue-500 transition-colors"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="hidden sm:block h-8 w-px bg-zinc-200 dark:bg-zinc-800"></div>

              <div>
                <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-0.5">
                  Phone / WhatsApp
                </div>
                <a
                  href={`tel:${socialLinks.rawPhone}`}
                  className="font-bold text-zinc-900 dark:text-zinc-200 hover:text-emerald-500 font-mono"
                >
                  +91 {socialLinks.rawPhone}
                </a>
              </div>
            </div>

            {/* Right Social Channels & Location */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-bold text-zinc-800 dark:text-zinc-200 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-blue-600" />
                <span>LinkedIn</span>
              </a>

              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-bold text-zinc-800 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>

              <div className="flex items-center gap-1 text-xs text-zinc-500 font-medium px-2">
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                <span>Bangalore, KA</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
