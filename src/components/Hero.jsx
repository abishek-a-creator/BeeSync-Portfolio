import React, { useState } from 'react';
import { 
  ArrowRight, 
  Terminal, 
  Cpu, 
  Sparkles, 
  Code2, 
  ShieldCheck, 
  Activity, 
  Layers, 
  Database,
  CheckCircle2,
  ChevronRight,
  ExternalLink
} from 'lucide-react';

export default function Hero({ onOpenSimulator }) {
  const [activeCodeTab, setActiveCodeTab] = useState('matchEngine');

  const techBadges = [
    { label: 'AI / ML', icon: Cpu, color: 'from-violet-500/20 to-purple-500/10 text-violet-300 border-violet-500/30' },
    { label: 'FULL-STACK', icon: Code2, color: 'from-blue-500/20 to-cyan-500/10 text-blue-300 border-blue-500/30' },
    { label: 'C++', icon: Terminal, color: 'from-indigo-500/20 to-violet-500/10 text-indigo-300 border-indigo-500/30' },
    { label: 'DATA SCIENCE', icon: Database, color: 'from-emerald-500/20 to-teal-500/10 text-emerald-300 border-emerald-500/30' },
  ];

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 lg:pt-40 lg:pb-32 flex items-center tech-grid overflow-hidden">
      {/* Soft Ambient Radial Light Blurs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[350px] bg-indigo-900/15 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-8">
            
            {/* Pill Label */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] backdrop-blur-md shadow-[0_0_20px_rgba(139,92,246,0.15)]">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
              </span>
              <span className="text-[11px] font-mono font-semibold tracking-widest text-violet-300 uppercase">
                AI • SOFTWARE • DATA
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[62px] font-extrabold tracking-tight text-white leading-[1.08]">
                BUILDING{' '}
                <span className="text-gradient-violet relative inline-block">
                  INTELLIGENT
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-violet-500 via-blue-500 to-transparent opacity-60"></span>
                </span>
                <br />
                DIGITAL EXPERIENCES.
              </h1>
              
              <div className="flex items-center gap-3 pt-1">
                <div className="h-px w-8 bg-violet-500/60 hidden sm:block"></div>
                <p className="text-base sm:text-lg font-mono font-medium text-slate-300">
                  I'm <span className="text-white font-bold tracking-wide">A.ABISHEK</span> —{' '}
                  <span className="text-violet-400 font-semibold">AI / ML ENGINEER</span> &{' '}
                  <span className="text-blue-400 font-semibold">FULL-STACK DEVELOPER</span>.
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl font-sans">
              "I build intelligent software products, AI-powered applications and modern full-stack experiences that turn complex ideas into practical digital solutions."
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <a
                href="#beesync"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 border border-violet-400/40 shadow-[0_0_35px_rgba(109,40,217,0.4)] hover:shadow-[0_0_45px_rgba(139,92,246,0.6)] transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span>VIEW MY WORK</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm font-semibold uppercase tracking-wider text-slate-200 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.12] hover:border-white/[0.25] backdrop-blur-md transition-all duration-300"
              >
                <span>LET'S CONNECT</span>
              </a>
            </div>

            {/* Small Tech Labels */}
            <div className="pt-4 flex flex-wrap gap-2.5 items-center">
              <span className="text-xs font-mono text-slate-500 mr-1 uppercase tracking-wider">Core Tech:</span>
              {techBadges.map((tech) => {
                const IconComponent = tech.icon;
                return (
                  <div
                    key={tech.label}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gradient-to-r ${tech.color} border text-xs font-mono font-medium backdrop-blur-sm transition-transform hover:scale-105`}
                  >
                    <IconComponent className="w-3.5 h-3.5" />
                    <span>{tech.label}</span>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Right Column: Premium Developer Visual & Telemetry Console */}
          <div className="lg:col-span-5 relative">
            
            {/* Developer Card Frame */}
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Outer decorative glow borders */}
              <div className="absolute -inset-1 bg-gradient-to-r from-violet-600/30 via-indigo-600/20 to-blue-600/30 rounded-2xl blur-xl opacity-70 group-hover:opacity-100 transition duration-1000 -z-10"></div>

              {/* Glass Frame Container */}
              <div className="glass-card rounded-2xl p-5 sm:p-6 border border-white/[0.1] shadow-2xl relative overflow-hidden backdrop-blur-2xl bg-[#0A1024]/70">
                
                {/* Header Profile Ribbon */}
                <div className="flex items-center justify-between pb-5 border-b border-white/[0.08]">
                  <div className="flex items-center gap-3.5">
                    {/* Developer Avatar / Initials Visual */}
                    <div className="relative">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 p-0.5 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                        <div className="w-full h-full bg-[#080B18] rounded-[10px] flex items-center justify-center">
                          <span className="text-base font-extrabold text-transparent bg-clip-text bg-gradient-to-tr from-violet-200 to-white font-mono">
                            AA
                          </span>
                        </div>
                      </div>
                      <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-[#080B18] rounded-full"></div>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-white tracking-wide font-sans">
                          A.ABISHEK
                        </h3>
                        <span className="px-1.5 py-0.5 text-[9px] font-mono uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded">
                          ACTIVE
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 font-mono">
                        Founder & AI Architect • BeeSync
                      </p>
                    </div>
                  </div>

                  {/* Latency / System health */}
                  <div className="text-right hidden sm:block">
                    <div className="text-[10px] font-mono text-slate-400">LATENCY</div>
                    <div className="text-xs font-mono font-bold text-violet-300">12.4 ms</div>
                  </div>
                </div>

                {/* Live Engineering Telemetry Snippet */}
                <div className="mt-5 space-y-4">
                  
                  {/* Code / Logic Terminal Preview */}
                  <div className="rounded-xl bg-[#050509]/90 border border-white/[0.06] p-3.5 font-mono text-xs overflow-hidden">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.06] text-[11px] text-slate-400">
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/60"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60"></div>
                        </div>
                        <span className="text-slate-300 text-[10px]">beesync_engine.cpp</span>
                      </div>
                      <span className="text-[10px] text-violet-400">C++20 SIMD</span>
                    </div>

                    <div className="text-slate-300 space-y-1 leading-relaxed text-[11px]">
                      <p className="text-slate-500">// Vector compatibility scoring pipeline</p>
                      <p>
                        <span className="text-purple-400">double</span> <span className="text-blue-400">computeMatchScore</span>(
                        <span className="text-purple-400">const</span> Profile& u1, 
                        <span className="text-purple-400">const</span> Profile& u2) {'{'}
                      </p>
                      <p className="pl-4">
                        <span className="text-purple-400">auto</span> s_vec = cosine_sim(u1.skills, u2.needs);
                      </p>
                      <p className="pl-4">
                        <span className="text-purple-400">return</span> (s_vec * <span className="text-amber-400">0.50</span>) + 
                        (u1.interest_match * <span className="text-amber-400">0.20</span>) + 
                        (u1.exp_weight * <span className="text-amber-400">0.15</span>) + 
                        (u1.role_fit * <span className="text-amber-400">0.15</span>);
                      </p>
                      <p>{'}'}</p>
                    </div>
                  </div>

                  {/* Realtime AI Match Metrics Gauge */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                      <div className="text-[10px] font-mono uppercase text-slate-400 flex items-center justify-between">
                        <span>BeeSync Match Rate</span>
                        <Sparkles className="w-3 h-3 text-violet-400" />
                      </div>
                      <div className="text-xl font-bold font-mono text-white mt-1">
                        95.4<span className="text-violet-400 text-sm">%</span>
                      </div>
                      <div className="text-[10px] text-emerald-400 font-mono mt-0.5">
                        ↑ 18.2% vs manual team pairing
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                      <div className="text-[10px] font-mono uppercase text-slate-400 flex items-center justify-between">
                        <span>Core Architecture</span>
                        <Cpu className="w-3 h-3 text-blue-400" />
                      </div>
                      <div className="text-xl font-bold font-mono text-white mt-1">
                        C++ & React
                      </div>
                      <div className="text-[10px] text-blue-300 font-mono mt-0.5">
                        High-throughput Matrix Engine
                      </div>
                    </div>
                  </div>

                  {/* Live Status Bar */}
                  <div className="p-3 rounded-xl bg-violet-950/20 border border-violet-500/20 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-2 h-2 rounded-full bg-violet-400 animate-ping"></div>
                      <span className="text-slate-200 font-medium font-sans">
                        Live Match Simulation Ready
                      </span>
                    </div>
                    <a
                      href="#engine"
                      className="text-violet-400 hover:text-violet-300 font-mono font-semibold flex items-center gap-1 group"
                    >
                      <span>Explore</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
