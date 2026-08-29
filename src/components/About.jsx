import React from 'react';
import { Brain, Code, Cpu, Database, Award, Sparkles, CheckCircle, Target, User, Compass } from 'lucide-react';

export default function About() {
  const technologies = [
    'C++', 'Python', 'JavaScript', 'HTML', 'CSS', 'React', 
    'Node.js', 'SQL', 'MongoDB', 'Machine Learning', 
    'Artificial Intelligence', 'Data Science', 'Git', 'GitHub'
  ];

  const metrics = [
    {
      id: '01',
      title: 'AI / ML',
      metric: 'Deep Learning & NLP',
      desc: 'Architecting intelligent neural models, recommendation algorithms, and predictive systems designed for practical production use.',
      icon: Brain,
      tag: 'Core Domain',
      gradient: 'from-violet-500/20 to-purple-500/5',
      borderColor: 'border-violet-500/20 hover:border-violet-500/40',
      accentColor: 'text-violet-400',
    },
    {
      id: '02',
      title: 'FULL-STACK',
      metric: 'Modern Web Architecture',
      desc: 'Developing end-to-end cloud platforms with React, Node.js, and SQL/MongoDB, engineered with responsive UX and clean APIs.',
      icon: Code,
      tag: 'Engineering',
      gradient: 'from-blue-500/20 to-indigo-500/5',
      borderColor: 'border-blue-500/20 hover:border-blue-500/40',
      accentColor: 'text-blue-400',
    },
    {
      id: '03',
      title: 'C++',
      metric: 'High-Performance Logic',
      desc: 'Writing optimized algorithmic computational logic with deterministic execution and clean memory management.',
      icon: Cpu,
      tag: 'Core Systems',
      gradient: 'from-indigo-500/20 to-violet-500/5',
      borderColor: 'border-indigo-500/20 hover:border-indigo-500/40',
      accentColor: 'text-indigo-400',
    },
    {
      id: '04',
      title: 'DATA SCIENCE',
      metric: 'Analytics & Pipelines',
      desc: 'Extracting actionable insights from multidimensional datasets through statistical modeling, feature engineering, and telemetry.',
      icon: Database,
      tag: 'Intelligence',
      gradient: 'from-emerald-500/20 to-teal-500/5',
      borderColor: 'border-emerald-500/20 hover:border-emerald-500/40',
      accentColor: 'text-emerald-400',
    },
  ];

  return (
    <section id="about" className="py-24 lg:py-32 relative tech-grid overflow-hidden border-t border-white/[0.05]">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-violet-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-mono font-semibold text-violet-300 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ABOUT ME</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            ENGINEERING WITH CURIOSITY.{' '}
            <span className="text-gradient-violet">
              BUILDING WITH PURPOSE.
            </span>
          </h2>
        </div>

        {/* Profile Card & Bio Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-stretch">
          
          {/* Profile Visual / Avatar Frame Area */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="glass-card rounded-2xl p-6 border border-white/[0.1] bg-[#080B18]/80 flex-1 flex flex-col justify-between relative overflow-hidden group">
              {/* Top ambient glow */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-violet-600/20 rounded-full blur-2xl group-hover:bg-violet-600/30 transition-all"></div>
              
              <div className="space-y-6 relative z-10">
                {/* Avatar / Profile Image Frame */}
                <div className="relative mx-auto w-36 h-36 rounded-2xl p-1 bg-gradient-to-tr from-violet-500 via-indigo-500 to-blue-500 shadow-[0_0_25px_rgba(139,92,246,0.3)]">
                  <div className="w-full h-full bg-[#050509] rounded-[14px] flex flex-col items-center justify-center relative overflow-hidden border border-white/[0.08]">
                    {/* Placeholder visual representation - can be replaced with real image */}
                    <div className="w-14 h-14 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 mb-1">
                      <User className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 font-semibold">A.ABISHEK</span>
                    <span className="text-[9px] font-mono text-violet-400">AI / ML Engineer</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-[#050509] rounded-full shadow" title="Available for projects"></div>
                </div>

                <div className="text-center space-y-1.5">
                  <h3 className="text-lg font-bold text-white font-sans tracking-wide">
                    A.ABISHEK
                  </h3>
                  <p className="text-xs font-mono text-violet-300 font-semibold">
                    AI / ML ENGINEER & FULL-STACK DEVELOPER
                  </p>
                  <p className="text-xs text-slate-400 font-mono">
                    B.Tech Artificial Intelligence & Data Science
                  </p>
                </div>
              </div>

              {/* Status pill */}
              <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500">Core Focus:</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  AI Systems & Web Tech
                </span>
              </div>
            </div>
          </div>

          {/* Bio & Career Objectives */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="glass-card rounded-2xl p-7 sm:p-9 border border-white/[0.08] bg-[#0A1024]/50 flex-1 flex flex-col justify-between space-y-6">
              
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400 uppercase tracking-wider">
                  <Compass className="w-4 h-4 text-violet-400" />
                  <span>Professional Introduction</span>
                </div>

                <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-sans font-normal">
                  "I am <strong className="text-white font-semibold">A.ABISHEK</strong>, an AI/ML Engineer and Full-Stack Developer focused on building intelligent software products and practical digital experiences. My work combines machine learning, data-driven problem solving and modern web technologies to transform ideas into usable products."
                </p>

                <div className="p-4 rounded-xl bg-violet-950/20 border border-violet-500/20 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold text-violet-300">
                    <Target className="w-3.5 h-3.5 text-violet-400" />
                    <span>Career Goal</span>
                  </div>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-sans">
                    "To build scalable AI-powered software systems that solve real-world problems while continuously growing as an AI and full-stack engineering professional."
                  </p>
                </div>
              </div>

              {/* Technologies List */}
              <div className="space-y-3 pt-4 border-t border-white/[0.06]">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                  Core Technologies:
                </span>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-mono text-slate-200 bg-white/[0.03] border border-white/[0.08] hover:border-violet-500/40 hover:text-white rounded-lg transition-all"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Four Compact Metrics Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`glass-card-interactive rounded-2xl p-6 border ${item.borderColor} bg-gradient-to-b ${item.gradient} flex flex-col justify-between group relative overflow-hidden`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] ${item.accentColor} group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500 group-hover:text-slate-300 transition-colors">
                      {item.id}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-white tracking-wide font-sans">
                        {item.title}
                      </h3>
                      <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06]">
                        {item.tag}
                      </span>
                    </div>

                    <div className={`text-xs font-mono font-semibold ${item.accentColor}`}>
                      {item.metric}
                    </div>

                    <p className="text-slate-400 text-xs leading-relaxed pt-2">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>Verified Competency</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Ready
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
