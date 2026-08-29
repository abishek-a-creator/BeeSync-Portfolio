import React, { useState } from 'react';
import { 
  Sparkles, 
  Users, 
  Target, 
  Cpu, 
  Layers, 
  Activity, 
  Search, 
  ArrowRight, 
  CheckCircle, 
  TrendingUp, 
  ShieldCheck, 
  Sliders, 
  ChevronRight, 
  Filter, 
  FolderKanban, 
  BarChart3, 
  RefreshCw,
  ExternalLink,
  Code2,
  Terminal,
  Zap
} from 'lucide-react';

export default function BeeSyncFeatured() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Interactive Simulator State
  const [selectedDomain, setSelectedDomain] = useState('AI_HEALTH');
  const [selectedRole, setSelectedRole] = useState('AI_ML');
  const [customExpWeight, setCustomExpWeight] = useState(3);
  const [isSimulating, setIsSimulating] = useState(false);

  const mockRecommendations = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'AI / ML Engineer',
      matchScore: 95,
      avatarInitials: 'SC',
      avatarBg: 'from-violet-600 to-indigo-600',
      skills: ['PyTorch', 'TensorFlow', 'NLP', 'Computer Vision', 'Python'],
      interest: 'Healthcare Diagnostics AI',
      exp: '3+ Yrs Hands-on',
      roleFit: 'Lead Model Architect',
      status: 'Open to Team Up',
      breakdown: { skill: 96, interest: 94, exp: 92, role: 98 }
    },
    {
      id: 2,
      name: 'Marcus Vance',
      role: 'Full-Stack Developer',
      matchScore: 92,
      avatarInitials: 'MV',
      avatarBg: 'from-blue-600 to-cyan-600',
      skills: ['React', 'Node.js', 'PostgreSQL', 'Tailwind', 'GraphQL'],
      interest: 'Cloud SaaS Platforms',
      exp: '2.5 Yrs Hands-on',
      roleFit: 'Full-Stack Lead',
      status: 'Available',
      breakdown: { skill: 93, interest: 90, exp: 89, role: 95 }
    },
    {
      id: 3,
      name: 'Elena Rostova',
      role: 'UI / UX Designer & Frontend',
      matchScore: 90,
      avatarInitials: 'ER',
      avatarBg: 'from-fuchsia-600 to-pink-600',
      skills: ['Figma', 'Design Systems', 'CSS3', 'React', 'User Research'],
      interest: 'Human-Centered AI Interfaces',
      exp: '2 Yrs Hands-on',
      roleFit: 'Product & Design Lead',
      status: 'Seeking Team',
      breakdown: { skill: 89, interest: 92, exp: 88, role: 91 }
    }
  ];

  const handleSimulate = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
    }, 600);
  };

  return (
    <section id="beesync" className="py-24 lg:py-36 relative tech-grid overflow-hidden border-t border-white/[0.08]">
      
      {/* Dramatic ambient backdrop glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-violet-600/15 rounded-full blur-[180px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-10 w-[600px] h-[500px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Pill Badge & Enterprise Headers */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-xs font-mono font-bold text-violet-300 uppercase tracking-widest shadow-[0_0_20px_rgba(139,92,246,0.2)]">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span>FEATURED FLAGSHIP PRODUCT</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            BEE<span className="text-violet-400">SYNC</span>
          </h2>

          <p className="text-lg sm:text-xl font-mono text-violet-300 font-semibold tracking-wide">
            AI-POWERED TEAM GOAL FINDER & TEAMMATE RECOMMENDATION SYSTEM
          </p>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto font-sans">
            A real, intelligent software ecosystem engineered by <strong className="text-white">A.ABISHEK</strong> that eliminates the chaos of project team formation by scoring technical compatibility across skills, goals, and domain requirements with 95%+ precision.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/[0.03] border border-white/[0.06]">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Find Teammates
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/[0.03] border border-white/[0.06]">
              <span className="w-2 h-2 rounded-full bg-violet-400"></span> Team Up
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/[0.03] border border-white/[0.06]">
              <span className="w-2 h-2 rounded-full bg-blue-400"></span> Achieve Goals
            </span>
          </div>
        </div>

        {/* ============================================================ */}
        {/* LARGE PRODUCT MOCKUP & LIVE DASHBOARD CONTAINER */}
        {/* ============================================================ */}
        <div className="relative mx-auto rounded-3xl p-1 bg-gradient-to-b from-violet-500/30 via-white/[0.06] to-transparent shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)]">
          <div className="glass-card rounded-[22px] bg-[#080B18]/95 backdrop-blur-2xl border border-white/[0.08] overflow-hidden">
            
            {/* Dashboard Browser Frame Bar */}
            <div className="px-6 py-4 bg-[#050509]/90 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              
              {/* Traffic lights & URL Bar */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>

                <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06] text-[11px] font-mono text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-slate-300 font-medium">https://beesync.network/app/recommendations</span>
                </div>
              </div>

              {/* Navigation / Tab Controls */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                    activeTab === 'dashboard'
                      ? 'bg-violet-600 text-white shadow-[0_0_12px_rgba(109,40,217,0.4)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Overview Dashboard
                </button>
                <button
                  onClick={() => setActiveTab('interactive')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium flex items-center gap-1.5 transition-all ${
                    activeTab === 'interactive'
                      ? 'bg-violet-600 text-white shadow-[0_0_12px_rgba(109,40,217,0.4)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Zap className="w-3 h-3 text-amber-300" />
                  <span>Live Simulator</span>
                </button>
              </div>

            </div>

            {/* Dashboard Body */}
            <div className="p-6 lg:p-8">
              
              {activeTab === 'dashboard' ? (
                /* TAB 1: PRODUCT DASHBOARD VIEW */
                <div className="space-y-8">
                  
                  {/* Top Stats Bar */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                      <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
                        <span>Best Match Rate</span>
                        <Target className="w-4 h-4 text-violet-400" />
                      </div>
                      <div className="text-2xl lg:text-3xl font-extrabold text-white font-mono mt-2">
                        95.4<span className="text-violet-400 text-base">%</span>
                      </div>
                      <div className="text-[11px] text-emerald-400 font-mono mt-1">
                        AI / ML Engineer Candidate
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                      <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
                        <span>Active Team Matches</span>
                        <Users className="w-4 h-4 text-blue-400" />
                      </div>
                      <div className="text-2xl lg:text-3xl font-extrabold text-white font-mono mt-2">
                        142
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono mt-1">
                        Calculated in last 24h
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                      <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
                        <span>Project Ideas</span>
                        <FolderKanban className="w-4 h-4 text-amber-400" />
                      </div>
                      <div className="text-2xl lg:text-3xl font-extrabold text-white font-mono mt-2">
                        28
                      </div>
                      <div className="text-[11px] text-amber-300/80 font-mono mt-1">
                        Active Cross-Domain Goals
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                      <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
                        <span>Match Accuracy</span>
                        <TrendingUp className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div className="text-2xl lg:text-3xl font-extrabold text-white font-mono mt-2">
                        98.2<span className="text-emerald-400 text-base">%</span>
                      </div>
                      <div className="text-[11px] text-emerald-400 font-mono mt-1">
                        Empirical Survey Feedback
                      </div>
                    </div>

                  </div>

                  {/* Main Grid: Recommended Teammates vs Active Projects */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Left: Recommended Teammates (Featured Cards) */}
                    <div className="lg:col-span-8 space-y-4">
                      
                      <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-violet-400" />
                          <h3 className="text-base font-bold text-white font-sans">
                            Recommended Teammates (Ranked by Compatibility)
                          </h3>
                        </div>
                        <span className="text-xs font-mono text-violet-400">
                          3 Top Matches
                        </span>
                      </div>

                      <div className="space-y-4">
                        {mockRecommendations.map((candidate) => (
                          <div
                            key={candidate.id}
                            className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-violet-500/40 hover:bg-white/[0.04] transition-all group"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                              
                              {/* Candidate Info */}
                              <div className="flex items-start gap-4">
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${candidate.avatarBg} flex items-center justify-center text-white font-mono font-bold text-sm shadow-md shrink-0`}>
                                  {candidate.avatarInitials}
                                </div>
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <h4 className="text-base font-bold text-white font-sans">
                                      {candidate.name}
                                    </h4>
                                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                      {candidate.status}
                                    </span>
                                  </div>
                                  <p className="text-xs font-mono text-violet-300 font-semibold">
                                    {candidate.role}
                                  </p>
                                  <p className="text-xs text-slate-400">
                                    Focus: <span className="text-slate-300">{candidate.interest}</span> • Exp: <span className="text-slate-300">{candidate.exp}</span>
                                  </p>
                                </div>
                              </div>

                              {/* Match Percentage Badge */}
                              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/[0.04]">
                                <div className="flex items-baseline gap-1 bg-violet-600/20 border border-violet-500/40 px-3 py-1.5 rounded-xl">
                                  <span className="text-lg font-extrabold font-mono text-white">
                                    {candidate.matchScore}%
                                  </span>
                                  <span className="text-[10px] font-mono text-violet-300 font-bold uppercase">
                                    MATCH
                                  </span>
                                </div>
                                <span className="text-[10px] font-mono text-slate-400 hidden sm:block">
                                  {candidate.roleFit}
                                </span>
                              </div>

                            </div>

                            {/* Skills Tags */}
                            <div className="mt-4 pt-3 border-t border-white/[0.04] flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap gap-1.5">
                                {candidate.skills.map((skill) => (
                                  <span
                                    key={skill}
                                    className="px-2 py-0.5 text-[10px] font-mono text-slate-300 bg-white/[0.03] border border-white/[0.06] rounded"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>

                              <button className="text-xs font-mono text-violet-400 hover:text-violet-300 flex items-center gap-1 font-semibold group-hover:translate-x-0.5 transition-transform">
                                <span>Invite to Team</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            </div>

                          </div>
                        ))}
                      </div>

                    </div>

                    {/* Right: Project Goals & Telemetry */}
                    <div className="lg:col-span-4 space-y-6">
                      
                      {/* Active Project Ideas */}
                      <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-4">
                        <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                          <h3 className="text-sm font-bold text-white font-sans flex items-center gap-2">
                            <FolderKanban className="w-4 h-4 text-blue-400" />
                            <span>My Project Goals</span>
                          </h3>
                          <span className="text-[10px] font-mono text-slate-400">In Progress</span>
                        </div>

                        <div className="space-y-3">
                          <div className="p-3 rounded-xl bg-[#050509]/60 border border-white/[0.06]">
                            <div className="flex justify-between items-start">
                              <h5 className="text-xs font-bold text-white font-sans">
                                BioMed AI Diagnostics
                              </h5>
                              <span className="text-[9px] font-mono text-violet-400 bg-violet-500/10 px-1.5 py-0.5 rounded">
                                3/4 Filled
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-400 mt-1">
                              Seeking 1 Full-Stack Developer with React & Node experience.
                            </p>
                            <div className="w-full h-1 bg-white/[0.06] rounded-full mt-2.5 overflow-hidden">
                              <div className="w-3/4 h-full bg-violet-500"></div>
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-[#050509]/60 border border-white/[0.06]">
                            <div className="flex justify-between items-start">
                              <h5 className="text-xs font-bold text-white font-sans">
                                Autonomous Drone Vision
                              </h5>
                              <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                                2/4 Filled
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-400 mt-1">
                              Seeking C++ Embedded & Computer Vision specialists.
                            </p>
                            <div className="w-full h-1 bg-white/[0.06] rounded-full mt-2.5 overflow-hidden">
                              <div className="w-2/4 h-full bg-blue-500"></div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Engine Live Status Box */}
                      <div className="p-5 rounded-2xl bg-gradient-to-br from-violet-950/40 to-blue-950/30 border border-violet-500/20 space-y-3">
                        <div className="flex items-center gap-2 text-violet-300 font-mono text-xs font-semibold">
                          <Activity className="w-4 h-4 text-violet-400 animate-pulse" />
                          <span>Algorithmic Telemetry</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">
                          BeeSync evaluates 4 multi-dimensional vectors: Skills (50%), Interest Alignment (20%), Experience Factor (15%), and Role Complementarity (15%).
                        </p>
                        <div className="pt-2 border-t border-white/[0.08] flex justify-between text-[10px] font-mono text-slate-400">
                          <span>Runtime: C++ Matrix Core</span>
                          <span className="text-emerald-400 font-semibold">Deterministic 0ms Latency</span>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>
              ) : (
                /* TAB 2: LIVE INTERACTIVE MATCH SIMULATOR */
                <div className="space-y-8 animate-fadeIn">
                  
                  <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-6">
                    <div>
                      <h3 className="text-lg font-bold text-white font-sans">
                        Interactive Teammate Compatibility Calculator
                      </h3>
                      <p className="text-xs text-slate-400 font-sans mt-1">
                        Select your project parameters below to simulate how BeeSync's algorithm scores team candidates in real time.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      
                      {/* Project Goal Domain */}
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block">
                          1. Project Domain
                        </label>
                        <select
                          value={selectedDomain}
                          onChange={(e) => { setSelectedDomain(e.target.value); handleSimulate(); }}
                          className="w-full bg-[#050509] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-violet-500"
                        >
                          <option value="AI_HEALTH">AI Healthcare & Diagnostics</option>
                          <option value="FINTECH">FinTech & Blockchain Security</option>
                          <option value="ROBOTICS">Robotics & Computer Vision</option>
                          <option value="SAAS">Enterprise Cloud SaaS</option>
                        </select>
                      </div>

                      {/* Required Missing Role */}
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block">
                          2. Target Teammate Role
                        </label>
                        <select
                          value={selectedRole}
                          onChange={(e) => { setSelectedRole(e.target.value); handleSimulate(); }}
                          className="w-full bg-[#050509] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-violet-500"
                        >
                          <option value="AI_ML">AI / ML Engineer</option>
                          <option value="FULL_STACK">Full-Stack Web Architect</option>
                          <option value="CPP">C++ Systems Specialist</option>
                          <option value="UIUX">UI / UX & Frontend Engineer</option>
                        </select>
                      </div>

                      {/* Experience Requirement */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs font-mono text-slate-300">
                          <span className="uppercase tracking-wider">3. Min Experience Factor</span>
                          <span className="text-violet-400 font-bold">{customExpWeight}+ Years</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="5"
                          value={customExpWeight}
                          onChange={(e) => { setCustomExpWeight(Number(e.target.value)); handleSimulate(); }}
                          className="w-full accent-violet-500 bg-white/10 rounded-lg cursor-pointer h-2"
                        />
                      </div>

                    </div>

                    {/* Calculated Live Match Result */}
                    <div className="p-6 rounded-2xl bg-[#050509] border border-violet-500/30 space-y-6">
                      
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300">
                            <Sparkles className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-xs font-mono text-slate-400">ENGINE EVALUATION RESULT</div>
                            <div className="text-base font-bold text-white font-sans">
                              {selectedRole === 'AI_ML' ? 'Sarah Chen' : selectedRole === 'FULL_STACK' ? 'Marcus Vance' : selectedRole === 'CPP' ? 'A.Abishek (Architect Match)' : 'Elena Rostova'}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="text-[10px] font-mono text-slate-400">COMPUTED SCORE</div>
                            <div className="text-2xl font-extrabold font-mono text-violet-400">
                              {selectedRole === 'AI_ML' ? 95 : selectedRole === 'FULL_STACK' ? 92 : selectedRole === 'CPP' ? 98 : 90}%
                            </div>
                          </div>
                          <span className="px-3 py-1 text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg">
                            OPTIMAL MATCH
                          </span>
                        </div>
                      </div>

                      {/* 4 Multi-Factor Breakdown Bars */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        
                        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1.5">
                          <div className="flex justify-between text-[11px] font-mono text-slate-400">
                            <span>Skill Overlap (50%)</span>
                            <span className="text-violet-300 font-bold">96%</span>
                          </div>
                          <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                            <div className="h-full bg-violet-500 rounded-full" style={{ width: '96%' }}></div>
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1.5">
                          <div className="flex justify-between text-[11px] font-mono text-slate-400">
                            <span>Interest Alignment (20%)</span>
                            <span className="text-blue-300 font-bold">94%</span>
                          </div>
                          <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 rounded-full" style={{ width: '94%' }}></div>
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1.5">
                          <div className="flex justify-between text-[11px] font-mono text-slate-400">
                            <span>Experience Fit (15%)</span>
                            <span className="text-indigo-300 font-bold">{Math.min(98, 85 + customExpWeight * 3)}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${Math.min(98, 85 + customExpWeight * 3)}%` }}></div>
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1.5">
                          <div className="flex justify-between text-[11px] font-mono text-slate-400">
                            <span>Role Synergy (15%)</span>
                            <span className="text-emerald-300 font-bold">95%</span>
                          </div>
                          <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: '95%' }}></div>
                          </div>
                        </div>

                      </div>

                    </div>

                  </div>

                </div>
              )}

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
