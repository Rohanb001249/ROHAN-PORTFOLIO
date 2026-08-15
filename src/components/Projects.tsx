import React, { useState } from 'react';
import {
  BookOpen,
  Brain,
  Smartphone,
  Cpu,
  Globe,
  ExternalLink,
  Github,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Layers,
  BarChart3,
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import { ProjectItem } from '../types';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
  selectedRoleFilter?: string;
}

export const Projects: React.FC<ProjectsProps> = ({
  onSelectProject,
  selectedRoleFilter,
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'AI/ML', label: 'AI / ML & NLP', icon: Brain },
    { id: 'Mobile & Android', label: 'Mobile & Android', icon: Smartphone },
    { id: 'Web & Full-Stack', label: 'Web & Full-Stack', icon: Globe },
    { id: 'IoT', label: 'IoT & Telemetry', icon: Cpu },
  ];

  const filteredProjects = projects.filter((p) => {
    if (filterCategory === 'all') return true;
    return p.category === filterCategory;
  });

  return (
    <section id="projects" className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Featured Engineering Work</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Projects & Case Studies
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-2">
            Real-world systems engineered across Natural Language Processing, Android application development, and connected telemetry.
          </p>
        </div>

        {/* Category Filters - Bento Pills */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-10">
          {categories.map((cat) => {
            const isSelected = filterCategory === cat.id;
            const IconComp = cat.icon;
            return (
              <button
                key={cat.id}
                type="button"
                id={`project-filter-${cat.id}`}
                onClick={() => setFilterCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                {IconComp && <IconComp className="w-3.5 h-3.5" />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {filteredProjects.map((project) => {
            const isAiml = project.category === 'AI/ML';
            const isMobile = project.category === 'Mobile & Android';

            return (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                className="flex flex-col justify-between p-6 sm:p-7 rounded-[2rem] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs bento-card-hover group"
              >
                <div className="space-y-4">
                  {/* Top Badges & Meta */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-3 py-1 text-[10px] font-bold rounded-full ${
                          isAiml
                            ? 'bg-purple-600/10 text-purple-600 dark:text-purple-400 border border-purple-500/20'
                            : isMobile
                            ? 'bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                            : 'bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-500/20'
                        }`}
                      >
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="px-2.5 py-0.5 text-[9px] font-bold rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                          MAJOR SHOWCASE
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-zinc-500 font-mono font-medium">{project.date}</span>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-500 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-zinc-500 font-medium mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Solution summary */}
                  <div className="space-y-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    <p>
                      <strong className="text-zinc-900 dark:text-zinc-200">Solution: </strong>
                      {project.solution}
                    </p>
                  </div>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 py-2 border-y border-zinc-100 dark:border-zinc-800">
                    {project.metrics.map((m, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 text-center"
                      >
                        <div className="text-sm sm:text-base font-display font-bold text-blue-600 dark:text-blue-400">
                          {m.value}
                        </div>
                        <div className="text-[10px] text-zinc-500 font-medium">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Technologies Pills */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-[10px] font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200/60 dark:border-zinc-700/60 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Actions: Case Study Modal & Repo Link */}
                <div className="pt-5 mt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    id={`open-modal-${project.id}`}
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors"
                  >
                    <span>View Case Study & Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={project.githubUrl || 'https://github.com/Rohanb001249'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full text-zinc-500 hover:text-zinc-900 dark:hover:text-white bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                    title="View GitHub Repository"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
