import React, { useState } from 'react';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Brain,
  Smartphone,
  Cpu,
  Layers,
  Sparkles,
  ArrowRight,
  Play,
  RotateCcw,
  Check,
  Bell,
  Activity,
  Award,
} from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  // NLP Interactive Demo state
  const [sampleEssayIndex, setSampleEssayIndex] = useState(0);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<{
    grammar: number;
    coherence: number;
    relevance: number;
    structure: number;
    overall: number;
    feedback: string[];
  } | null>(null);

  // Mobile Prototype state
  const [activeMobileTab, setActiveMobileTab] = useState<'profile' | 'vaccines' | 'camps'>('vaccines');

  // IoT Sensor Demo state
  const [sensorValues, setSensorValues] = useState({
    moisture: 42,
    temperature: 28.4,
    humidity: 65,
    status: 'Optimal Irrigation Required in 3h',
  });

  const sampleEssays = [
    {
      title: 'Impact of AI on Modern Education',
      text: 'Artificial Intelligence is revolutionizing modern education by enabling personalized learning pathways. Adaptive algorithms analyze student comprehension in real time, adjusting pedagogical difficulty dynamically. However, ethical concerns regarding data privacy and equitable access must be addressed by institutions.',
    },
    {
      title: 'Renewable Energy Transition in Developing Economies',
      text: 'Transitioning to renewable energy sources such as solar and wind presents both immense ecological benefits and infrastructural challenges. Grid stabilization and initial capital investment require public-private partnerships to sustain long-term decarbonization goals.',
    },
  ];

  const handleRunNlpEvaluation = () => {
    setIsEvaluating(true);
    setEvaluationResult(null);
    setTimeout(() => {
      setIsEvaluating(false);
      setEvaluationResult({
        grammar: 94,
        coherence: 91,
        relevance: 96,
        structure: 89,
        overall: 92.5,
        feedback: [
          'High semantic alignment with prompt topic (BERT Cosine: 0.94)',
          'Complex sentence syntax identified with accurate subordinate clauses',
          'Lexical diversity score: 0.82 (Rich academic vocabulary)',
          'Cohesion marker: Strong paragraph topic transitions identified by spaCy',
        ],
      });
    }, 1200);
  };

  const handleRefreshIotSensors = () => {
    setSensorValues({
      moisture: Math.floor(35 + Math.random() * 30),
      temperature: +(26 + Math.random() * 6).toFixed(1),
      humidity: Math.floor(55 + Math.random() * 25),
      status: Math.random() > 0.5 ? 'Normal Field Telemetry - Soil Moisture Healthy' : 'Alert Trigger: Micro-Irrigation Valve Activated',
    });
  };

  return (
    <div
      id="project-case-study-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-zinc-900 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 shadow-2xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-zinc-100 dark:border-zinc-800">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 text-[10px] font-bold rounded-full bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                {project.category}
              </span>
              <span className="text-[11px] text-zinc-500 font-mono font-medium">{project.date}</span>
              <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                • {project.role}
              </span>
            </div>
            <h2 className="text-xl sm:text-3xl font-display font-bold text-zinc-900 dark:text-zinc-100">
              {project.title}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project modal"
            className="p-2 rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-white bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Problem vs Solution Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/60 space-y-2">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              The Engineering Problem
            </h3>
            <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/60 space-y-2">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              Architected Solution
            </h3>
            <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Interactive Simulation Sandbox */}
        <div className="p-5 sm:p-6 rounded-[2rem] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-500" />
              <span>Interactive System Sandbox / Live Simulator</span>
            </h3>
            <span className="text-[10px] font-bold text-blue-500 bg-blue-600/10 px-2.5 py-0.5 rounded-full border border-blue-500/20">
              LIVE SIMULATOR
            </span>
          </div>

          {/* Autograde NLP Simulation */}
          {project.id === 'autograde' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-zinc-700 dark:text-zinc-300">
                    Sample Student Essay:
                  </span>
                  <div className="flex gap-1.5">
                    {sampleEssays.map((essay, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setSampleEssayIndex(idx);
                          setEvaluationResult(null);
                        }}
                        className={`px-3 py-1 text-xs font-bold rounded-full transition-colors ${
                          sampleEssayIndex === idx
                            ? 'bg-blue-600 text-white'
                            : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700'
                        }`}
                      >
                        Sample #{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-mono">
                  "{sampleEssays[sampleEssayIndex].text}"
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleRunNlpEvaluation}
                  disabled={isEvaluating}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-xs transition-all disabled:opacity-50"
                >
                  {isEvaluating ? (
                    <>
                      <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                      <span>Running BERT / RoBERTa Pipeline...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Run Transformer Score Pipeline</span>
                    </>
                  )}
                </button>
                <span className="text-[11px] text-zinc-500">
                  Runs tokenization, semantic embeddings & rubric scoring
                </span>
              </div>

              {evaluationResult && (
                <div className="p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-blue-500/30 space-y-3 animate-in fade-in duration-300">
                  <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2">
                    <span className="font-bold text-xs uppercase tracking-widest text-zinc-500">
                      Automated Scoring Breakdown:
                    </span>
                    <span className="text-sm font-display font-extrabold text-blue-500">
                      Overall Score: {evaluationResult.overall} / 100
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div className="p-2.5 bg-zinc-50 dark:bg-zinc-800/60 rounded-xl text-center">
                      <div className="text-[10px] text-zinc-500">Grammar & Syntax</div>
                      <div className="font-bold text-sm text-emerald-500">
                        {evaluationResult.grammar}%
                      </div>
                    </div>
                    <div className="p-2.5 bg-zinc-50 dark:bg-zinc-800/60 rounded-xl text-center">
                      <div className="text-[10px] text-zinc-500">Semantic Coherence</div>
                      <div className="font-bold text-sm text-blue-500">
                        {evaluationResult.coherence}%
                      </div>
                    </div>
                    <div className="p-2.5 bg-zinc-50 dark:bg-zinc-800/60 rounded-xl text-center">
                      <div className="text-[10px] text-zinc-500">Topic Relevance</div>
                      <div className="font-bold text-sm text-indigo-500">
                        {evaluationResult.relevance}%
                      </div>
                    </div>
                    <div className="p-2.5 bg-zinc-50 dark:bg-zinc-800/60 rounded-xl text-center">
                      <div className="text-[10px] text-zinc-500">Structural Flow</div>
                      <div className="font-bold text-sm text-amber-500">
                        {evaluationResult.structure}%
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1 pt-1">
                    <div className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300">
                      Transformer Diagnostic Feedback:
                    </div>
                    <ul className="space-y-1">
                      {evaluationResult.feedback.map((item, i) => (
                        <li
                          key={i}
                          className="text-xs text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5"
                        >
                          <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Grama Vaxi Mobile Prototype Simulation */}
          {project.id === 'grama-vaxi' && (
            <div className="space-y-4">
              <div className="flex gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
                <button
                  type="button"
                  onClick={() => setActiveMobileTab('vaccines')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-full transition-colors ${
                    activeMobileTab === 'vaccines'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  Vaccine Schedule Tracker
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMobileTab('profile')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-full transition-colors ${
                    activeMobileTab === 'profile'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  Animal Digital Profile
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMobileTab('camps')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-full transition-colors ${
                    activeMobileTab === 'camps'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  Veterinary Camp Broadcast
                </button>
              </div>

              <div className="p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                {activeMobileTab === 'vaccines' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-zinc-900 dark:text-zinc-100">
                      <span>Upcoming Immunization Triggers (Firebase Sync)</span>
                      <span className="text-emerald-500 flex items-center gap-1">
                        <Activity className="w-3.5 h-3.5" /> Live Sync
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 flex items-center justify-between">
                        <div>
                          <div className="font-bold text-xs text-zinc-900 dark:text-zinc-100">
                            FMD (Foot & Mouth Disease) Booster
                          </div>
                          <div className="text-[11px] text-zinc-500">
                            Tag ID: #KA-04-9821 (Dairy Cattle #3)
                          </div>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          Due in 4 Days
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 flex items-center justify-between">
                        <div>
                          <div className="font-bold text-xs text-zinc-900 dark:text-zinc-100">
                            HS (Haemorrhagic Septicaemia) Primary Shot
                          </div>
                          <div className="text-[11px] text-zinc-500">
                            Tag ID: #KA-04-9824 (Calf A)
                          </div>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300">
                          Completed
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeMobileTab === 'profile' && (
                  <div className="space-y-2 text-xs">
                    <div className="font-bold text-zinc-900 dark:text-zinc-100">
                      Registered Livestock Profile Record (Firestore Schema):
                    </div>
                    <div className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-xl font-mono text-[11px] text-zinc-700 dark:text-zinc-300 space-y-1">
                      <div>RFID_Tag: "KA-04-9821"</div>
                      <div>Species: "Bovine / Holstein Friesian Cross"</div>
                      <div>Owner: "Ramesh K. (Village Sector 4)"</div>
                      <div>Last_Vaccination: "2026-02-18" | Next_Due: "2026-05-18"</div>
                      <div>Health_Status: "Active / Monitored"</div>
                    </div>
                  </div>
                )}

                {activeMobileTab === 'camps' && (
                  <div className="p-3.5 rounded-xl bg-blue-600/10 border border-blue-500/20 space-y-2">
                    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xs">
                      <Bell className="w-4 h-4" />
                      <span>District Veterinary Camp Notification</span>
                    </div>
                    <p className="text-xs text-zinc-700 dark:text-zinc-300">
                      Free Annual Vaccination & De-worming camp scheduled at Panchayat Community Hall next Tuesday (09:00 AM - 04:00 PM). Automated SMS & push notification broadcast dispatched to 140+ registered farmers.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* IoT Telemetry Simulation */}
          {project.id === 'iot-agri-telemetry' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-zinc-900 dark:text-zinc-100">
                  Real-Time Edge Sensor Packet Stream (MQTT / MySQL):
                </span>
                <button
                  type="button"
                  onClick={handleRefreshIotSensors}
                  className="px-3 py-1 text-xs font-bold rounded-full bg-blue-600 text-white hover:bg-blue-500"
                >
                  Poll Edge Sensor
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="p-3 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-center">
                  <div className="text-[10px] text-zinc-500">Soil Moisture</div>
                  <div className="text-lg font-bold text-blue-500">
                    {sensorValues.moisture}%
                  </div>
                </div>
                <div className="p-3 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-center">
                  <div className="text-[10px] text-zinc-500">Ambient Temp</div>
                  <div className="text-lg font-bold text-amber-500">
                    {sensorValues.temperature} °C
                  </div>
                </div>
                <div className="p-3 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-center">
                  <div className="text-[10px] text-zinc-500">Humidity</div>
                  <div className="text-lg font-bold text-emerald-500">
                    {sensorValues.humidity}%
                  </div>
                </div>
              </div>

              <div className="p-2.5 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs font-mono text-zinc-600 dark:text-zinc-400">
                Log: {sensorValues.status}
              </div>
            </div>
          )}

          {/* Portfolio Hub Simulation */}
          {project.id === 'rohan-portfolio-hub' && (
            <div className="space-y-2 text-xs text-zinc-700 dark:text-zinc-300">
              <p>
                This live portfolio runs on React 19, TypeScript, Tailwind CSS v4, Motion, and an integrated ATS PDF generator. All components adhere strictly to accessibility standards and dynamic role filtering.
              </p>
              <div className="flex gap-2">
                <span className="px-2.5 py-1 bg-white dark:bg-zinc-900 rounded-full border border-zinc-200 dark:border-zinc-800 font-mono text-[11px]">
                  ⚡ Lighthouse: 100/100
                </span>
                <span className="px-2.5 py-1 bg-white dark:bg-zinc-900 rounded-full border border-zinc-200 dark:border-zinc-800 font-mono text-[11px]">
                  📄 ATS Parsable
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Architecture Highlights */}
        <div className="space-y-2">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-500" />
            <span>Architecture & Engineering Highlights</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {project.architectureHighlights.map((arch, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 text-xs text-zinc-700 dark:text-zinc-300 flex items-start gap-2"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                <span>{arch}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Key Responsibilities & Achievements */}
        <div className="space-y-2">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
            Responsibilities & Key Milestones
          </h3>
          <ul className="space-y-1.5">
            {project.achievements.map((ach, idx) => (
              <li
                key={idx}
                className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 flex items-start gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{ach}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies Tags */}
        <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Tech Stack:</span>
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-[10px] font-mono font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-500 dark:hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
