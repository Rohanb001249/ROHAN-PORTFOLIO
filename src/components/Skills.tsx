import React, { useState } from 'react';
import {
  Code2,
  Brain,
  Smartphone,
  Database,
  Search,
  CheckCircle2,
  Sparkles,
  Users,
  Terminal,
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { SkillItem } from '../types';

interface SkillsProps {
  selectedRoleFilter?: string;
}

export const Skills: React.FC<SkillsProps> = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categoryIcons: Record<string, React.ElementType> = {
    languages: Code2,
    aiml: Brain,
    'mobile-web': Smartphone,
    'tools-data': Database,
    'soft-skills': Users,
  };

  // Extract all skills or filtered by category
  const allSkillsList: SkillItem[] = skillCategories.flatMap((cat) => cat.skills);

  const displayedSkills = (
    activeCategory === 'all'
      ? allSkillsList
      : skillCategories.find((cat) => cat.id === activeCategory)?.skills || []
  ).filter((skill) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    const matchesName = skill.name.toLowerCase().includes(query);
    const matchesTags = skill.tags?.some((t) => t.toLowerCase().includes(query));
    return matchesName || matchesTags;
  });

  return (
    <section id="skills" className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Skills & Technical Expertise
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-2">
            Demonstrated capabilities across AI/ML pipelines, native Android mobile applications, database engineering, and core algorithms.
          </p>
        </div>

        {/* Filter Bar & Search Input */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 bg-white dark:bg-zinc-900 rounded-full border border-zinc-200 dark:border-zinc-800 shadow-2xs w-full md:w-auto">
            <button
              type="button"
              id="skill-cat-all"
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all ${
                activeCategory === 'all'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              All Skills ({allSkillsList.length})
            </button>
            {skillCategories.map((cat) => {
              const IconComponent = categoryIcons[cat.id] || Code2;
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  id={`skill-cat-${cat.id}`}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-full transition-all ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  <IconComponent className="w-3.5 h-3.5" />
                  <span>{cat.name.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              id="skill-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. Python, BERT)..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Skills Cards Grid */}
        {displayedSkills.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-zinc-900 rounded-[2rem] border border-zinc-200 dark:border-zinc-800">
            <p className="text-xs text-zinc-500">
              No skills found matching "{searchQuery}". Try a different term.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {displayedSkills.map((skill, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl bg-white dark:bg-zinc-900 border transition-all duration-200 bento-card-hover ${
                  skill.highlight
                    ? 'border-blue-500/40 shadow-xs'
                    : 'border-zinc-200 dark:border-zinc-800 shadow-2xs'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    {skill.highlight && (
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                    )}
                    <h3 className="font-display font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">
                      {skill.name}
                    </h3>
                  </div>
                  <span
                    className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                      skill.experienceLevel === 'Proficient'
                        ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-500/20'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700'
                    }`}
                  >
                    {skill.experienceLevel}
                  </span>
                </div>

                {/* Progress Level Bar */}
                <div className="space-y-1 mb-2.5">
                  <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
                    <span>Proficiency</span>
                    <span className="font-bold text-blue-500">{skill.level}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>

                {/* Tags */}
                {skill.tags && skill.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {skill.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[9px] font-medium rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200/60 dark:border-zinc-700/60 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Bottom Core Summary Bento Banner */}
        <div className="mt-8 p-6 rounded-[2rem] bg-zinc-900 border border-zinc-800 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-display font-bold text-sm sm:text-base text-zinc-100">
              Strong Algorithmic Core & Rapid Technology Onboarding
            </h3>
            <p className="text-xs text-zinc-400">
              Proficient in Python, Java, Kotlin, SQL, and Machine Learning pipelines with hands-on production internship experience.
            </p>
          </div>
          <a
            href="#projects"
            id="skills-view-projects-btn"
            className="px-5 py-2.5 text-xs font-bold rounded-full bg-blue-600 text-white hover:bg-blue-500 shadow-sm shrink-0 transition-colors"
          >
            See Applied in Projects
          </a>
        </div>
      </div>
    </section>
  );
};
