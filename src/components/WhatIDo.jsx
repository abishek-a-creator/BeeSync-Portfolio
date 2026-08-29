import React from 'react';
import { Brain, Layout, Globe, Bot, ArrowRight, Sparkles, Check } from 'lucide-react';

export default function WhatIDo() {
  const services = [
    {
      number: '01',
      title: 'AI / ML DEVELOPMENT',
      category: 'Intelligent Systems',
      icon: Brain,
      description: 'Machine learning solutions, intelligent systems and data-driven applications.',
      capabilities: [
        'Vector Similarity Recommendation Logic',
        'Supervised & Unsupervised Machine Learning Models',
        'Data-driven heuristic scoring algorithms',
        'Model Evaluation & Performance Metrics'
      ],
      gradient: 'from-violet-600/10 via-purple-600/5 to-transparent',
      accent: 'text-violet-400',
      borderAccent: 'group-hover:border-violet-500/40'
    },
    {
      number: '02',
      title: 'FULL-STACK DEVELOPMENT',
      category: 'End-to-End Platforms',
      icon: Layout,
      description: 'Modern responsive web applications using frontend and backend technologies.',
      capabilities: [
        'Component-Driven Modern React Architectures',
        'Node.js RESTful API endpoints & middleware',
        'Relational (SQL) & Document (MongoDB) schemas',
        'Clean state management and API integration'
      ],
      gradient: 'from-blue-600/10 via-indigo-600/5 to-transparent',
      accent: 'text-blue-400',
      borderAccent: 'group-hover:border-blue-500/40'
    },
    {
      number: '03',
      title: 'WEB APPLICATION DEVELOPMENT',
      category: 'User-Focused Web Apps',
      icon: Globe,
      description: 'Fast, responsive and user-focused web applications.',
      capabilities: [
        'Glassmorphic & dark technology UI systems',
        'Accessible, mobile-optimized responsive design',
        'Zero layout shifts & fast 60fps micro-interactions',
        'Cross-browser and multi-device compatibility'
      ],
      gradient: 'from-indigo-600/10 via-violet-600/5 to-transparent',
      accent: 'text-indigo-400',
      borderAccent: 'group-hover:border-indigo-500/40'
    },
    {
      number: '04',
      title: 'AUTOMATION',
      category: 'Productivity & Workflows',
      icon: Bot,
      description: 'Automation solutions that reduce repetitive tasks and improve productivity.',
      capabilities: [
        'Automated data extraction & aggregation scripts',
        'Workflow streamlining & batch processing',
        'Report generation & metric telemetry',
        'Algorithmic decision support tools'
      ],
      gradient: 'from-emerald-600/10 via-teal-600/5 to-transparent',
      accent: 'text-emerald-400',
      borderAccent: 'group-hover:border-emerald-500/40'
    },
  ];

  return (
    <section id="services" className="py-24 lg:py-32 relative tech-grid overflow-hidden border-t border-white/[0.05]">
      {/* Glow */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[500px] bg-violet-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-mono font-semibold text-violet-300 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SERVICES & CAPABILITIES</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            WHAT <span className="text-gradient-violet">I DO</span>
          </h2>
          
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed font-sans">
            Specialized technical engineering services designed to turn complex software and AI requirements into reliable digital products.
          </p>
        </div>

        {/* 4 Premium Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.number}
                className={`glass-card-interactive rounded-2xl p-8 border border-white/[0.08] ${svc.borderAccent} bg-gradient-to-br ${svc.gradient} flex flex-col justify-between group transition-all duration-300`}
              >
                <div>
                  {/* Top Bar: Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-2xl sm:text-3xl font-mono font-extrabold text-slate-600 group-hover:text-slate-400 transition-colors">
                      {svc.number}
                    </span>
                    <div className={`p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] ${svc.accent} group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title & Category */}
                  <div className="space-y-1 mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                      {svc.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white font-sans tracking-tight">
                      {svc.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-6 font-sans">
                    {svc.description}
                  </p>

                  {/* Capability List */}
                  <div className="space-y-2.5 pt-4 border-t border-white/[0.06]">
                    {svc.capabilities.map((cap, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs text-slate-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-violet-400"></div>
                        <span className="font-sans">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="pt-8 mt-6 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400">Inquiry & Collaboration</span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-violet-400 group-hover:text-violet-300 group-hover:underline"
                  >
                    <span>Discuss Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
