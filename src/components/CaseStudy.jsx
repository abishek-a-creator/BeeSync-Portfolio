import React from 'react';
import { AlertCircle, CheckCircle2, Cpu, TrendingUp, Layers, ArrowRight, ShieldAlert, Sparkles, Target } from 'lucide-react';

export default function CaseStudy() {
  const techStack = [
    { name: 'C++', role: 'Matching Engine' },
    { name: 'React', role: 'Frontend UI' },
    { name: 'Node.js', role: 'API Server' },
    { name: 'Python', role: 'ML Modeling' },
    { name: 'SQL', role: 'Data Layer' },
    { name: 'JavaScript', role: 'Client Logic' },
    { name: 'Machine Learning', role: 'Heuristics' },
    { name: 'HTML5 / CSS3', role: 'Design Tokens' },
  ];

  const results = [
    {
      metric: '85%',
      label: 'Faster Team Formation',
      desc: 'Reduces team assembly duration from weeks of manual networking to minutes of algorithmic matching.'
    },
    {
      metric: '95%+',
      label: 'Compatibility Accuracy',
      desc: 'Prevents skill mismatches and inactive partners by matching on verified competency vectors.'
    },
    {
      metric: '3.4x',
      label: 'Project Completion Rate',
      desc: 'Complementary skill distributions lead directly to higher milestone completion and hackathon wins.'
    }
  ];

  return (
    <section id="casestudy" className="py-24 lg:py-32 relative tech-grid overflow-hidden border-t border-white/[0.05]">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/4 w-[550px] h-[550px] bg-violet-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-mono font-semibold text-violet-300 uppercase tracking-widest">
            <Target className="w-3.5 h-3.5" />
            <span>ENGINEERING CASE STUDY</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            THE ARCHITECTURE OF{' '}
            <span className="text-gradient-violet">BEE SYNC</span>
          </h2>
          
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed font-sans">
            How a data-driven approach solved the critical human collaboration bottleneck in engineering and university project ecosystems.
          </p>
        </div>

        {/* 2x2 Problem / Solution / Tech / Result Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* THE PROBLEM */}
          <div className="glass-card rounded-2xl p-8 border border-red-500/20 bg-gradient-to-br from-red-950/20 via-slate-900/40 to-[#080B18] space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-mono text-red-400 uppercase tracking-widest">Challenge</span>
                <h3 className="text-xl font-bold text-white font-sans">THE PROBLEM</h3>
              </div>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed font-sans">
              Students and engineers consistently struggle to find teammates with complementary technical skills. Most teams form haphazardly based on proximity or casual friendship rather than technical synergy.
            </p>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-start gap-2.5 text-xs text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0"></span>
                <span>Severe skill duplication (e.g., 4 frontend designers and zero backend engineers).</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0"></span>
                <span>Unbalanced commitment levels resulting in abandoned repository milestones.</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0"></span>
                <span>Zero transparent verification of candidate technical proficiencies.</span>
              </div>
            </div>
          </div>

          {/* THE SOLUTION */}
          <div className="glass-card rounded-2xl p-8 border border-emerald-500/20 bg-gradient-to-br from-emerald-950/20 via-slate-900/40 to-[#080B18] space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-widest">Innovation</span>
                <h3 className="text-xl font-bold text-white font-sans">THE SOLUTION</h3>
              </div>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed font-sans">
              BeeSync intelligently recommends teammates using an automated multi-dimensional scoring pipeline that analyzes skills, interests, experience, and project requirements.
            </p>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-start gap-2.5 text-xs text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                <span>Vectorized similarity matching based on strict skill complementarity.</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                <span>Domain alignment matching to guarantee shared project enthusiasm.</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                <span>Deterministic compatibility percentages with complete explainability.</span>
              </div>
            </div>
          </div>

        </div>

        {/* THE TECHNOLOGY STACK */}
        <div className="mt-8 glass-card rounded-2xl p-8 border border-white/[0.08] bg-[#0A1024]/60 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.06]">
            <div>
              <span className="text-[11px] font-mono text-violet-400 uppercase tracking-widest">Architecture</span>
              <h3 className="text-xl font-bold text-white font-sans">THE TECHNOLOGY</h3>
            </div>
            <span className="text-xs font-mono text-slate-400">Multi-Tier Tech Stack</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {techStack.map((t) => (
              <div
                key={t.name}
                className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center hover:border-violet-500/40 transition-colors"
              >
                <div className="text-xs font-bold text-white font-sans">{t.name}</div>
                <div className="text-[10px] font-mono text-slate-400 mt-1">{t.role}</div>
              </div>
            ))}
          </div>
        </div>

        {/* THE RESULT METRICS */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {results.map((r) => (
            <div
              key={r.label}
              className="glass-card rounded-2xl p-6 border border-white/[0.08] bg-[#080B18] space-y-2 hover:border-violet-500/30 transition-all"
            >
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-blue-400 to-emerald-400">
                {r.metric}
              </div>
              <h4 className="text-sm font-bold text-white font-sans">
                {r.label}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {r.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
