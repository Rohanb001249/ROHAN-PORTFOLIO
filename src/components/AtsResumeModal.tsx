import React, { useState } from 'react';
import {
  X,
  Printer,
  Copy,
  Check,
  Download,
  FileText,
  Sparkles,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo, socialLinks, educationList, certifications } from '../data/portfolioData';

interface AtsResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AtsResumeModal: React.FC<AtsResumeModalProps> = ({ isOpen, onClose }) => {
  const [copiedText, setCopiedText] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
      });
    } catch {
      // ignore
    }
    window.print();
  };

  const plainTextResume = `================================================================================
ROHAN B - AI/ML ENGINEER & SOFTWARE DEVELOPER
Email: ${socialLinks.email} | Phone: ${socialLinks.phone} | Bangalore, Karnataka
LinkedIn: ${socialLinks.linkedin} | GitHub: ${socialLinks.github}
================================================================================

EXECUTIVE SUMMARY
--------------------------------------------------------------------------------
Aspiring Software Developer and AI/ML Engineer with a solid foundation in Python, Java, Machine Learning, Natural Language Processing (BERT, RoBERTa), and Database Management Systems. Experienced in developing AI-powered applications and mobile solutions through production internships and academic capstone projects. Skilled in problem-solving, algorithmic thinking, and software engineering with hands-on experience in NLP pipelines, Android native development (Kotlin, Firebase), and web technologies. Eager to contribute technical expertise to build scalable, high-impact software systems.

TECHNICAL SKILLS
--------------------------------------------------------------------------------
• Programming Languages: Python, Java, Kotlin, C, C++, JavaScript (ES6+), SQL
• AI / ML Technologies: Machine Learning, Natural Language Processing (NLP), BERT & RoBERTa Transformers, Scikit-learn, spaCy, Feature Extraction, Semantic Analysis
• Mobile & Web Technologies: Android Studio, XML, RecyclerView, Material Design, HTML5, CSS3, React.js, REST APIs
• Databases & Cloud: Firebase (Firestore, Authentication, Cloud Messaging), MySQL, DBMS
• Developer Tools & Software: Git, GitHub, Visual Studio Code, Android Studio, Postman

PROFESSIONAL EXPERIENCE
--------------------------------------------------------------------------------
MINDMATRIX — Bangalore, Karnataka
Android App Development Intern (Grama Vaxi) | Feb 2026 – May 2026
• Developed an Android application for livestock vaccination tracking and health management using Kotlin and Android Studio.
• Implemented animal registration and profile management features for maintaining comprehensive digital livestock records.
• Built vaccination reminder and automated notification functionality to help farmers track immunization schedules and minimize livestock mortality.
• Developed disease reporting and medical camp alert modules to improve communication and rapid response.
• Designed responsive mobile interfaces using XML, RecyclerView, and Material Components.
• Integrated Firebase Firestore for efficient real-time cloud data storage and offline caching.
• Tested and optimized application performance across multiple Android device specifications.
Impact:
- Improved accessibility of livestock health information for rural farmers.
- Enhanced awareness and adherence to vaccination schedules through automated reminders.
- Delivered a user-friendly digital solution for livestock healthcare management.

MAJOR PROJECTS
--------------------------------------------------------------------------------
AUTOGRADE — AI-Based Automated Paper Correction & Essay Evaluation System
Project Contributor & NLP Lead | Jul 2025 – Dec 2025
• Developed an AI-based automated paper correction system using NLP and Machine Learning.
• Implemented essay evaluation based on grammar, coherence, content relevance, and structural cohesion.
• Utilized fine-tuned BERT and RoBERTa models for automated scoring and intelligent feedback generation.
• Applied NLP techniques for text preprocessing, feature extraction, and semantic analysis.
• Integrated spaCy and Scikit-learn for efficient text processing and machine learning workflows.
• Designed a web-based interface for essay submission, scoring breakdown, and result generation.
• Conducted testing and optimization to improve evaluation accuracy and reduce manual grading time by ~85%.

EDUCATION
--------------------------------------------------------------------------------
• Bachelor of Engineering (B.E.) in Artificial Intelligence and Machine Learning
  MVJ College of Engineering, Bangalore | 2022 – 2026 | CGPA: 7.5 / 10
• Pre-University Education (12th Grade / PUC - PCMC) | 2022 | Percentage: 81%
• Secondary School Education (10th Grade / SSLC) | 2020 | Percentage: 82%

AWARDS & CERTIFICATIONS
--------------------------------------------------------------------------------
• Successfully completed Introduction to Internet of Things (IoT) course in NPTEL.
• Successfully completed Android App Development Internship at Mindmatrix.
• Certified in Natural Language Processing & Transformer Architectures (MVJCE).

LANGUAGES KNOWN & SOFT SKILLS
--------------------------------------------------------------------------------
• Languages Known: English (Professional), Kannada (Native), Tamil (Fluent), Hindi (Working)
• Soft Skills: Problem Solving, Communication & Teamwork, Time Management, Adaptability, Rapid Learning
`;

  const handleCopyPlainText = () => {
    navigator.clipboard.writeText(plainTextResume);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2200);
  };

  return (
    <div
      id="ats-resume-viewer-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white dark:bg-zinc-900 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="p-4 sm:p-5 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-blue-600/10 text-blue-500">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-display font-bold text-zinc-900 dark:text-zinc-100">
                ATS-Optimized Resume Viewer
              </h2>
              <p className="text-[10px] font-mono text-zinc-500">
                100% Parsable by Taleo, Workday, Greenhouse & Lever
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              id="ats-copy-plain-text-btn"
              onClick={handleCopyPlainText}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors shadow-2xs"
            >
              {copiedText ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Copied Text!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Copy Plain Text</span>
                </>
              )}
            </button>

            <button
              type="button"
              id="ats-print-pdf-btn"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-xs transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="p-2 rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Body Canvas - Clean A4 Style */}
        <div
          id="ats-resume-printable-area"
          className="flex-1 overflow-y-auto p-6 sm:p-10 bg-white text-slate-900 text-xs sm:text-sm font-sans space-y-6 print:p-0 print:text-black print:m-0"
        >
          {/* Header */}
          <div className="text-center space-y-1.5 border-b-2 border-slate-900 pb-4">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              ROHAN B
            </h1>
            <p className="text-xs sm:text-sm text-slate-700 font-medium">
              Bangalore, Karnataka, India • {socialLinks.phone} • {socialLinks.email}
            </p>
            <p className="text-xs text-slate-600 font-medium space-x-2">
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-blue-700 hover:underline"
              >
                linkedin.com/in/Rohanb001249
              </a>
              <span>•</span>
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="text-blue-700 hover:underline"
              >
                github.com/Rohanb001249
              </a>
            </p>
          </div>

          {/* Section: Executive Summary */}
          <div className="space-y-1.5">
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5">
              Executive Summary
            </h2>
            <p className="text-xs text-slate-800 leading-relaxed text-justify">
              Aspiring Software Developer and AI/ML Engineer with a solid foundation in Python, Java, Machine Learning, Natural Language Processing (BERT, RoBERTa), and Database Management Systems. Experienced in developing AI-powered applications and mobile solutions through production internships and academic capstone projects. Skilled in problem-solving, algorithmic thinking, and software engineering with hands-on experience in NLP pipelines, Android native development (Kotlin, Firebase), and web technologies. Eager to contribute technical expertise to build scalable, high-impact software systems.
            </p>
          </div>

          {/* Section: Technical Skills */}
          <div className="space-y-1.5">
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5">
              Technical Skills
            </h2>
            <div className="text-xs text-slate-800 space-y-1">
              <div>
                <strong>Programming Languages:</strong> Python, Java, Kotlin, C, C++, JavaScript, SQL
              </div>
              <div>
                <strong>AI/ML Technologies:</strong> Machine Learning, Natural Language Processing (NLP), BERT & RoBERTa Transformers, Scikit-learn, spaCy, Feature Extraction, Semantic Analysis
              </div>
              <div>
                <strong>Mobile & Web Technologies:</strong> Android Studio, Kotlin, XML, RecyclerView, Material Components, HTML5, CSS3, React.js, REST APIs
              </div>
              <div>
                <strong>Databases & Cloud:</strong> Firebase (Firestore, Authentication, Cloud Messaging), MySQL, Relational DBMS
              </div>
              <div>
                <strong>Tools & Software:</strong> Git, GitHub, Visual Studio Code, Android Studio, Postman
              </div>
              <div>
                <strong>Soft Skills:</strong> Problem Solving, Communication & Teamwork, Time Management, Adaptability, Quick Learning
              </div>
              <div>
                <strong>Languages Known:</strong> English, Kannada, Tamil, Hindi
              </div>
            </div>
          </div>

          {/* Section: Professional Experience */}
          <div className="space-y-2">
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5">
              Professional Experience
            </h2>

            <div className="space-y-1">
              <div className="flex items-center justify-between font-bold text-xs text-slate-900">
                <span>MINDMATRIX — Android App Development Intern (Grama Vaxi)</span>
                <span>Feb 2026 – May 2026</span>
              </div>
              <div className="text-xs text-slate-700 italic">Bangalore, Karnataka</div>
              <ul className="list-disc list-outside pl-4 text-xs text-slate-800 space-y-1">
                <li>Developed an Android application for livestock vaccination tracking and health management using Kotlin and Android Studio.</li>
                <li>Implemented animal registration and profile management features for maintaining comprehensive digital livestock records.</li>
                <li>Built vaccination reminder and automated notification functionality to help farmers track immunization schedules and minimize livestock mortality.</li>
                <li>Developed disease reporting and medical camp alert modules to improve communication and veterinary outreach.</li>
                <li>Designed responsive mobile interfaces using XML, RecyclerView, and Material Components.</li>
                <li>Integrated Firebase Firestore for efficient real-time cloud data storage and offline caching.</li>
                <li>Tested and optimized application performance across multiple Android device specifications.</li>
              </ul>
            </div>
          </div>

          {/* Section: Major Projects */}
          <div className="space-y-2">
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5">
              Key Projects
            </h2>

            <div className="space-y-1">
              <div className="flex items-center justify-between font-bold text-xs text-slate-900">
                <span>AUTOGRADE — AI Automated Paper Correction & Essay Scoring Engine</span>
                <span>Jul 2025 – Dec 2025</span>
              </div>
              <div className="text-xs text-slate-700 italic">
                Role: Project Contributor & NLP Lead | Technologies: Python, BERT, RoBERTa, spaCy, Scikit-learn, HTML/CSS/JS
              </div>
              <ul className="list-disc list-outside pl-4 text-xs text-slate-800 space-y-1">
                <li>Developed an AI-based automated paper correction system using NLP and Machine Learning.</li>
                <li>Implemented essay evaluation based on grammar, coherence, content relevance, and structure.</li>
                <li>Utilized BERT and RoBERTa models for automated scoring and intelligent feedback generation.</li>
                <li>Applied NLP techniques for text preprocessing, feature extraction, and semantic analysis.</li>
                <li>Integrated spaCy and Scikit-learn for efficient text processing and machine learning workflows.</li>
                <li>Designed a web-based interface for essay submission, rubric scoring, and instant feedback.</li>
              </ul>
            </div>
          </div>

          {/* Section: Education */}
          <div className="space-y-1.5">
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5">
              Education
            </h2>
            <div className="text-xs text-slate-800 space-y-1">
              <div className="flex justify-between">
                <span>
                  <strong>Bachelor of Engineering (B.E.) in Artificial Intelligence & Machine Learning</strong> — MVJ College of Engineering
                </span>
                <span className="font-bold">2026 | CGPA: 7.5</span>
              </div>
              <div className="flex justify-between">
                <span><strong>Pre-University Education (12th Grade / PUC - PCMC)</strong> — Karnataka Board</span>
                <span className="font-bold">2022 | 81%</span>
              </div>
              <div className="flex justify-between">
                <span><strong>Secondary School Education (10th Grade / SSLC)</strong> — Karnataka Board</span>
                <span className="font-bold">2020 | 82%</span>
              </div>
            </div>
          </div>

          {/* Section: Awards & Certifications */}
          <div className="space-y-1.5">
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5">
              Awards & Certifications
            </h2>
            <ul className="list-disc list-outside pl-4 text-xs text-slate-800 space-y-0.5">
              <li>Successfully completed Introduction to Internet of Things (IoT) course in NPTEL.</li>
              <li>Successfully completed Android App Development Internship at Mindmatrix.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
