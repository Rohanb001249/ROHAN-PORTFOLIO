import React, { useState } from 'react';
import {
  X,
  Code2,
  Terminal,
  Globe,
  UploadCloud,
  Check,
  Copy,
  Sparkles,
  Layers,
  ArrowRight,
  Lightbulb,
} from 'lucide-react';

interface DeploymentGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeploymentGuideModal: React.FC<DeploymentGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activePlatform, setActivePlatform] = useState<'vercel' | 'netlify' | 'github' | 'enhancements'>('vercel');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleCopyCommand = (cmd: string, idx: number) => {
    navigator.clipboard.writeText(cmd);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const platforms = [
    { id: 'vercel', name: 'Vercel Deploy' },
    { id: 'netlify', name: 'Netlify Deploy' },
    { id: 'github', name: 'GitHub Pages' },
    { id: 'enhancements', name: 'Future Roadmap & Enhancements' },
  ];

  return (
    <div
      id="deployment-guide-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white dark:bg-zinc-900 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="p-4 sm:p-5 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-blue-600/10 text-blue-500">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-display font-bold text-zinc-900 dark:text-zinc-100">
                Architecture, Setup & Deployment Guide
              </h2>
              <p className="text-[10px] font-mono text-zinc-500">
                Step-by-step instructions for local execution, production build & one-click hosting
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close guide modal"
            className="p-2 rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Platform Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-3 bg-zinc-100/60 dark:bg-zinc-800/40 border-b border-zinc-200 dark:border-zinc-800">
          {platforms.map((plat) => (
            <button
              key={plat.id}
              type="button"
              onClick={() => setActivePlatform(plat.id as any)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activePlatform === plat.id
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-xs'
                  : 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200/80 dark:border-zinc-700/60'
              }`}
            >
              {plat.name}
            </button>
          ))}
        </div>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          {/* Vercel Deployment */}
          {activePlatform === 'vercel' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                <UploadCloud className="w-4 h-4 text-blue-600" />
                <span>Deploying to Vercel (Recommended - Zero Config)</span>
              </div>
              <p>
                Vercel natively supports Vite + React projects. You can deploy via GitHub integration or directly with the Vercel CLI in under 60 seconds.
              </p>

              <div className="space-y-2">
                <div className="font-semibold text-slate-900 dark:text-white">
                  Option 1: Deploy via Vercel CLI:
                </div>
                <div className="p-3 bg-slate-950 text-slate-100 rounded-xl font-mono text-xs space-y-1 relative group">
                  <div>npm i -g vercel</div>
                  <div>vercel</div>
                  <button
                    type="button"
                    onClick={() => handleCopyCommand('npm i -g vercel && vercel', 1)}
                    className="absolute right-2 top-2 p-1.5 bg-slate-800 rounded hover:bg-slate-700 text-slate-300"
                  >
                    {copiedIndex === 1 ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-semibold text-slate-900 dark:text-white">
                  Option 2: Git-Based Continuous Deployment:
                </div>
                <ol className="list-decimal list-inside space-y-1 pl-1">
                  <li>Push your repository to GitHub: <code className="font-mono text-blue-600 dark:text-blue-400">git push origin main</code></li>
                  <li>Go to <strong className="text-slate-900 dark:text-white">vercel.com</strong> and click <strong>"Add New Project"</strong>.</li>
                  <li>Import the <strong className="text-slate-900 dark:text-white">Rohanb001249/portfolio</strong> repository.</li>
                  <li>Framework Preset: <strong>Vite</strong> | Build Command: <code className="font-mono">npm run build</code> | Output: <code className="font-mono">dist</code>.</li>
                  <li>Click <strong>Deploy</strong>.</li>
                </ol>
              </div>
            </div>
          )}

          {/* Netlify Deployment */}
          {activePlatform === 'netlify' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                <Globe className="w-4 h-4 text-emerald-500" />
                <span>Deploying to Netlify</span>
              </div>
              <p>
                Netlify offers instantaneous worldwide CDN distribution with automatic HTTPS and continuous branch previews.
              </p>

              <div className="space-y-2">
                <div className="font-semibold text-slate-900 dark:text-white">
                  Option 1: Netlify CLI:
                </div>
                <div className="p-3 bg-slate-950 text-slate-100 rounded-xl font-mono text-xs space-y-1 relative">
                  <div>npm install -g netlify-cli</div>
                  <div>npm run build</div>
                  <div>netlify deploy --prod --dir=dist</div>
                  <button
                    type="button"
                    onClick={() => handleCopyCommand('npm run build && npx netlify-cli deploy --prod --dir=dist', 2)}
                    className="absolute right-2 top-2 p-1.5 bg-slate-800 rounded hover:bg-slate-700 text-slate-300"
                  >
                    {copiedIndex === 2 ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-semibold text-slate-900 dark:text-white">
                  Option 2: Netlify Web Dashboard:
                </div>
                <p>
                  Drag and drop the generated <code className="font-mono bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">dist</code> folder into the Netlify Drop dashboard, or connect your GitHub repository for automated continuous deployments.
                </p>
              </div>
            </div>
          )}

          {/* GitHub Pages */}
          {activePlatform === 'github' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                <Code2 className="w-4 h-4 text-purple-500" />
                <span>Deploying to GitHub Pages</span>
              </div>
              <p>
                Host your portfolio directly on your GitHub profile domain: <code className="font-mono text-blue-600 dark:text-blue-400">https://rohanb001249.github.io/portfolio</code>
              </p>

              <div className="space-y-2">
                <div className="font-semibold text-slate-900 dark:text-white">
                  Step 1: Install gh-pages package:
                </div>
                <div className="p-3 bg-slate-950 text-slate-100 rounded-xl font-mono text-xs relative">
                  <div>npm install --save-dev gh-pages</div>
                  <button
                    type="button"
                    onClick={() => handleCopyCommand('npm install --save-dev gh-pages', 3)}
                    className="absolute right-2 top-2 p-1.5 bg-slate-800 rounded hover:bg-slate-700 text-slate-300"
                  >
                    {copiedIndex === 3 ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-semibold text-slate-900 dark:text-white">
                  Step 2: Add deploy script to package.json:
                </div>
                <div className="p-3 bg-slate-950 text-slate-100 rounded-xl font-mono text-xs">
                  <div>"scripts": &#123;</div>
                  <div className="pl-4">"predeploy": "npm run build",</div>
                  <div className="pl-4">"deploy": "gh-pages -d dist"</div>
                  <div>&#125;</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-semibold text-slate-900 dark:text-white">
                  Step 3: Trigger deployment:
                </div>
                <div className="p-3 bg-slate-950 text-slate-100 rounded-xl font-mono text-xs relative">
                  <div>npm run deploy</div>
                  <button
                    type="button"
                    onClick={() => handleCopyCommand('npm run deploy', 4)}
                    className="absolute right-2 top-2 p-1.5 bg-slate-800 rounded hover:bg-slate-700 text-slate-300"
                  >
                    {copiedIndex === 4 ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Enhancement Suggestions */}
          {activePlatform === 'enhancements' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <span>Recommended Technical Enhancements for Rohan B</span>
              </div>
              <p>
                Strategic suggestions to maximize recruiter conversion and technical depth:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1.5">
                  <div className="font-bold text-xs text-blue-600 dark:text-blue-400">
                    1. HuggingFace Model Demo
                  </div>
                  <p className="text-xs">
                    Deploy a live FastAPI / Gradio interface on HuggingFace Spaces hosting the fine-tuned BERT essay evaluator so recruiters can test live scoring.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1.5">
                  <div className="font-bold text-xs text-emerald-600 dark:text-emerald-400">
                    2. Grama Vaxi Video Demo & APK
                  </div>
                  <p className="text-xs">
                    Record a 60-second screen capture of the Android app running on an emulator, showcasing the vaccination notification scheduler and Firebase sync.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1.5">
                  <div className="font-bold text-xs text-purple-600 dark:text-purple-400">
                    3. LeetCode / HackerRank Badges
                  </div>
                  <p className="text-xs">
                    Add live LeetCode rating widgets or solved count badges (150+ DSA questions) to highlight strong Data Structures & Algorithms problem-solving.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1.5">
                  <div className="font-bold text-xs text-amber-600 dark:text-amber-400">
                    4. Custom Domain Name
                  </div>
                  <p className="text-xs">
                    Link a custom domain such as <code className="font-mono text-[11px]">rohanb.dev</code> or <code className="font-mono text-[11px]">rohanb.tech</code> via DNS CNAME records for maximum brand recognition.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <span className="text-[11px] text-slate-500 font-mono">
            Vite 6 + React 19 + Tailwind CSS v4
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
