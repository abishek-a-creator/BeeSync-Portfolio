import React, { useState } from 'react';
import { 
  Cpu, 
  Terminal, 
  ArrowRight, 
  CheckCircle2, 
  Code2, 
  Layers, 
  Sparkles, 
  Database, 
  Sliders, 
  Zap,
  Info,
  Server
} from 'lucide-react';

export default function CppEngine() {
  const [activeStep, setActiveStep] = useState(3); // default highlighted at Compatibility Engine

  const pipelineSteps = [
    {
      id: 0,
      name: 'USER PROFILE',
      subtitle: 'Candidate Vector',
      desc: 'Raw student data including technical competencies, proficiency levels, and availability parsed into structured JSON.',
      badge: 'Input Stage'
    },
    {
      id: 1,
      name: 'SKILL ANALYSIS',
      subtitle: 'Tokenization & Normalization',
      desc: 'Skills are mapped against standard taxonomy matrices (e.g. PyTorch -> Deep Learning, React -> Modern Frontend).',
      badge: 'Parsing'
    },
    {
      id: 2,
      name: 'PROJECT REQUIREMENTS',
      subtitle: 'Target Need Specification',
      desc: 'Project lead specifies mandatory stack requirements, target domains, and required role quotas.',
      badge: 'Constraint Definition'
    },
    {
      id: 3,
      name: 'COMPATIBILITY ENGINE',
      subtitle: 'C++ Algorithmic Core',
      desc: 'Calculates multi-dimensional cosine similarity and weighted Jaccard indices across multi-tier criteria.',
      badge: 'Execution Core'
    },
    {
      id: 4,
      name: 'MATCH SCORE',
      subtitle: 'Weighted Synthesis',
      desc: 'Applies deterministic mathematical weights (50% Skill, 20% Interest, 15% Exp, 15% Role) to generate a composite score.',
      badge: 'Synthesis'
    },
    {
      id: 5,
      name: 'RECOMMENDED TEAMMATE',
      subtitle: 'Ranked Result Output',
      desc: 'Ranked candidates presented to user via React client interface with explainable compatibility badges.',
      badge: 'Delivery'
    }
  ];

  const weightBreakdown = [
    { label: 'SKILL MATCH', weight: '50%', color: 'from-violet-600 to-indigo-600', text: 'text-violet-400', desc: 'Direct overlap between required technologies and candidate mastery' },
    { label: 'INTEREST MATCH', weight: '20%', color: 'from-blue-600 to-cyan-600', text: 'text-blue-400', desc: 'Alignment on project domain, vision, and long-term goal' },
    { label: 'EXPERIENCE FACTOR', weight: '15%', color: 'from-indigo-600 to-purple-600', text: 'text-indigo-400', desc: 'Years of practical development and repository milestone history' },
    { label: 'ROLE COMPATIBILITY', weight: '15%', color: 'from-emerald-600 to-teal-600', text: 'text-emerald-400', desc: 'Complementary synergy without redundant role overlap' },
  ];

  return (
    <section id="engine" className="py-24 lg:py-36 relative tech-grid overflow-hidden border-t border-white/[0.05]">
      {/* Background Glows */}
      <div className="absolute top-1/3 right-10 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[180px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-mono font-semibold text-violet-300 uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5" />
            <span>ALGORITHMIC INFRASTRUCTURE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            THE ENGINE BEHIND{' '}
            <span className="text-gradient-violet">BEE SYNC</span>
          </h2>
          
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed font-sans">
            A look into the hybrid computational architecture: how optimized C++ algorithms compute compatibility scores at microsecond latency while JavaScript orchestrates the interactive client experience.
          </p>
        </div>

        {/* ============================================================ */}
        {/* INTERACTIVE ARCHITECTURE PIPELINE FLOW */}
        {/* ============================================================ */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/[0.08] bg-[#080B18]/80 mb-12">
          
          <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/[0.06]">
            <div>
              <h3 className="text-base font-bold text-white font-sans">
                Six-Stage Matching Pipeline Flow
              </h3>
              <p className="text-xs font-mono text-slate-400">
                Click any stage below to inspect the mathematical and computational transformations
              </p>
            </div>
            <span className="text-xs font-mono text-violet-400 px-3 py-1 rounded-lg bg-violet-500/10 border border-violet-500/20 hidden sm:inline-block">
              Interactive Inspector
            </span>
          </div>

          {/* Pipeline Node Steps (Horizontal on desktop, vertical on mobile) */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
            {pipelineSteps.map((step, idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={step.name}
                  onClick={() => setActiveStep(idx)}
                  className={`p-3.5 rounded-xl text-left border transition-all relative overflow-hidden flex flex-col justify-between ${
                    isSelected
                      ? 'bg-violet-600/20 border-violet-500/60 shadow-[0_0_20px_rgba(139,92,246,0.3)] ring-1 ring-violet-500/40'
                      : 'bg-white/[0.02] border-white/[0.06] hover:border-white/[0.15] hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                      <span>0{idx + 1}</span>
                      <span className={`text-[9px] px-1 rounded ${isSelected ? 'bg-violet-500 text-white' : 'bg-white/[0.05] text-slate-400'}`}>
                        {step.badge}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-white font-sans tracking-tight pt-1">
                      {step.name}
                    </div>
                  </div>

                  <div className="text-[10px] font-mono text-violet-400 mt-2 truncate">
                    {step.subtitle}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Detailed Inspector Box */}
          <div className="p-5 rounded-xl bg-[#050509] border border-violet-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30">
                  STAGE 0{activeStep + 1}
                </span>
                <h4 className="text-sm font-bold text-white font-sans">
                  {pipelineSteps[activeStep].name} — {pipelineSteps[activeStep].subtitle}
                </h4>
              </div>
              <p className="text-xs text-slate-300 font-sans max-w-2xl">
                {pipelineSteps[activeStep].desc}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Vector Dimension: 128-float</span>
            </div>
          </div>

        </div>

        {/* ============================================================ */}
        {/* FORMULA WEIGHT BREAKDOWN & HYBRID ARCHITECTURE EXPLANATION */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Weight Breakdown Cards */}
          <div className="lg:col-span-7 space-y-4">
            
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <h3 className="text-base font-bold text-white font-sans">
                Algorithmic Weight Distribution
              </h3>
              <span className="text-xs font-mono text-slate-400">
                Sum: 100%
              </span>
            </div>

            <div className="space-y-3">
              {weightBreakdown.map((item) => (
                <div
                  key={item.label}
                  className="glass-card rounded-xl p-4 border border-white/[0.08] hover:border-violet-500/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white font-sans">{item.label}</span>
                      <span className={`text-xs font-mono font-bold ${item.text}`}>
                        — {item.weight}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">
                      {item.desc}
                    </p>
                  </div>

                  <div className="w-full sm:w-32 h-2 bg-white/[0.05] rounded-full overflow-hidden shrink-0">
                    <div
                      className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                      style={{ width: item.weight }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Total Synthesized Result Banner */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-violet-950/60 via-indigo-950/40 to-blue-950/40 border border-violet-500/40 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-500/40 flex items-center justify-center text-violet-300">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    FINAL COMPUTED COMPATIBILITY
                  </div>
                  <div className="text-lg font-bold text-white font-sans">
                    Optimal Candidate Recommendation
                  </div>
                </div>
              </div>

              <div className="text-right">
                <span className="text-2xl sm:text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-blue-300">
                  95%
                </span>
                <div className="text-[10px] font-mono text-emerald-400">
                  High Confidence
                </div>
              </div>
            </div>

          </div>

          {/* Technical Architecture Clarification (Accurate & Enterprise) */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <h3 className="text-base font-bold text-white font-sans flex items-center gap-2">
                <Server className="w-4 h-4 text-violet-400" />
                <span>Hybrid Runtime Stack</span>
              </h3>
              <span className="text-xs font-mono text-violet-400">C++ & JavaScript</span>
            </div>

            <div className="glass-card rounded-2xl p-6 border border-white/[0.08] bg-[#0A1024]/70 space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-300 shrink-0">
                  <Info className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white font-mono uppercase">
                    Architectural Separation of Concerns
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    BeeSync utilizes an engineered hybrid model: <strong>C++</strong> provides the high-performance matrix and vector similarity engine for intensive combinatorial matchmaking, while <strong>JavaScript / React</strong> provides the reactive, zero-friction web interface.
                  </p>
                </div>
              </div>

              {/* Code Snippet Comparison */}
              <div className="p-3.5 rounded-xl bg-[#050509] border border-white/[0.06] font-mono text-[11px] space-y-2 text-slate-300">
                <div className="text-[10px] text-slate-500 flex justify-between">
                  <span>// C++ Core Engine</span>
                  <span className="text-violet-400">High-Throughput</span>
                </div>
                <div className="text-purple-300">
                  double calculateSimilarity(const std::vector&lt;float&gt;& a, const std::vector&lt;float&gt;& b)
                </div>
                <div className="text-slate-400 pl-3">
                  // SIMD Dot Product & Norm calculation
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#050509] border border-white/[0.06] font-mono text-[11px] space-y-2 text-slate-300">
                <div className="text-[10px] text-slate-500 flex justify-between">
                  <span>// JavaScript / React Web Layer</span>
                  <span className="text-blue-400">Reactive Presentation</span>
                </div>
                <div className="text-blue-300">
                  const {`{ recommendations, loading }`} = useBeeSyncMatcher(projectState);
                </div>
                <div className="text-slate-400 pl-3">
                  // Renders real-time UI components
                </div>
              </div>

              <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Memory Footprint: Minimal</span>
                <span className="text-emerald-400">Benchmark: 0.12ms / 10k items</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
