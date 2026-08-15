import React from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Code2,
  Heart,
  FileText,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';

interface FooterProps {
  onOpenAtsResume: () => void;
  onOpenDeploymentGuide: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAtsResume,
  onOpenDeploymentGuide,
}) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="main-footer"
      className="py-12 text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-[2rem] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-zinc-100 dark:border-zinc-800">
            {/* Col 1: Identity & Summary (6 cols) */}
            <div className="md:col-span-6 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs tracking-wider shadow-xs">
                  RB
                </div>
                <span className="font-display font-bold text-base text-zinc-900 dark:text-zinc-100">
                  {personalInfo.name}
                </span>
              </div>
              <p className="text-xs text-zinc-500 max-w-md leading-relaxed">
                AI/ML Engineer and Software Developer specializing in Natural Language Processing, Transformer models (BERT/RoBERTa), Android Kotlin apps, and modern full-stack systems.
              </p>
              <div className="text-[11px] font-mono text-zinc-500">
                Bangalore, Karnataka, India • B.E. AI & ML (MVJCE 2026)
              </div>
            </div>

            {/* Col 2: Quick Links (3 cols) */}
            <div className="md:col-span-3 space-y-2.5">
              <div className="font-bold text-[10px] uppercase tracking-widest text-zinc-900 dark:text-zinc-100">
                Portfolio Navigation
              </div>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#about" className="hover:text-blue-500 transition-colors">
                    About & Background
                  </a>
                </li>
                <li>
                  <a href="#skills" className="hover:text-blue-500 transition-colors">
                    Skills & Tech Matrix
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-blue-500 transition-colors">
                    Projects & NLP Case Studies
                  </a>
                </li>
                <li>
                  <a href="#experience" className="hover:text-blue-500 transition-colors">
                    Work Experience
                  </a>
                </li>
                <li>
                  <a href="#education" className="hover:text-blue-500 transition-colors">
                    Education & Certifications
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Recruiter & Developer Tools (3 cols) */}
            <div className="md:col-span-3 space-y-2.5">
              <div className="font-bold text-[10px] uppercase tracking-widest text-zinc-900 dark:text-zinc-100">
                Recruiter Resources
              </div>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={onOpenAtsResume}
                    className="flex items-center gap-1.5 text-blue-500 font-semibold hover:underline"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Download ATS Resume</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenDeploymentGuide}
                    className="flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-white transition-colors"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Setup & Deploy Guide</span>
                  </button>
                </li>
                <li>
                  <a
                    href={`mailto:${socialLinks.email}`}
                    className="flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Direct Email Contact</span>
                  </a>
                </li>
                <li>
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-white transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn Profile</span>
                  </a>
                </li>
                <li>
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-white transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub Profile</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-zinc-500">
            <div>
              © {currentYear} Rohan B. All rights reserved. ATS Compliant Portfolio.
            </div>
            <div className="flex items-center gap-4">
              <a
                href={`mailto:${socialLinks.email}`}
                className="hover:text-blue-500 transition-colors"
              >
                {socialLinks.email}
              </a>
              <span>•</span>
              <a
                href={`tel:${socialLinks.rawPhone}`}
                className="hover:text-emerald-500 transition-colors"
              >
                +91 {socialLinks.rawPhone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
