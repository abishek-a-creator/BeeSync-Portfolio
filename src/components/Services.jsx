import React from 'react';
import { Sparkles, BrainCircuit, Globe, Database, Cog, ArrowRight, ShieldCheck, Check } from 'lucide-react';

export default function Services() {
  const serviceCategories = [
    {
      title: 'AI APPLICATIONS',
      subtitle: 'Intelligent Model Engineering',
      icon: BrainCircuit,
      desc: 'Developing specialized machine learning and deep learning applications with low latency and high accuracy.',
      deliverables: [
        'Custom Recommendation & Matchmaking Systems',
        'NLP Summarization & Information Retrieval Agents',
        'Computer Vision & Real-Time Object Recognition',
        'Model Quantization & Inference Optimization'
      ],
      tag: 'Machine Learning'
    },
    {
      title: 'WEB APPLICATIONS',
      subtitle: 'Modern Cloud & Full-Stack Systems',
      icon: Globe,
      desc: 'Engineering resilient, scalable, and responsive web platforms utilizing modern React frameworks and clean REST APIs.',
      deliverables: [
        'Single Page Applications (SPA) with React & Tailwind',
        'Scalable Node.js & Express RESTful Microservices',
        'Secure Authentication & Session Management',
        'Modern Glassmorphic & High-Conversion UI/UX'
      ],
      tag: 'Full-Stack'
    },
    {
      title: 'DATA-DRIVEN SYSTEMS',
      subtitle: 'Pipelines & Statistical Intelligence',
      icon: Database,
      desc: 'Transforming chaotic operational data into structured analytical pipelines with automated aggregation and dashboards.',
      deliverables: [
        'Exploratory Data Analysis (EDA) & Feature Extraction',
        'Relational Database Architecture & SQL Tuning',
        'Interactive Telemetry & Metrics Dashboards',
        'Predictive Regression & Clustering Pipelines'
      ],
      tag: 'Data Science'
    },
    {
      title: 'SOFTWARE SOLUTIONS',
      subtitle: 'High-Performance Algorithmic Engineering',
      icon: Cog,
      desc: 'Writing optimized computational code with C++ and modern standards for memory efficiency and predictable runtimes.',
      deliverables: [
        'Vectorized Algorithmic Core Development (C++)',
        'Complex Data Structure Implementation (Trees, Graphs)',
        'Benchmarking, Profiling & Latency Reduction',
        'Modular Clean Architecture & Refactoring'
      ],
      tag: 'Core Systems'
    }
  ];

  return (
    <section className="py-24 lg:py-32 relative tech-grid overflow-hidden border-t border-white/[0.05]">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[180px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-mono font-semibold text-violet-300 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SOLUTIONS & DELIVERY</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            ENGINEERING <span className="text-gradient-violet">SOLUTIONS</span>
          </h2>
          
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed font-sans">
            Tailored technical expertise designed for startups, technology enterprises, and innovative research teams requiring rigorous execution.
          </p>
        </div>

        {/* 4 Clean Enterprise Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCategories.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="glass-card-interactive rounded-2xl p-6 border border-white/[0.08] hover:border-violet-500/40 bg-[#080B18]/70 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-violet-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white font-sans tracking-wide mb-1">
                    {item.title}
                  </h3>
                  <div className="text-xs font-mono text-violet-300/90 mb-3">
                    {item.subtitle}
                  </div>

                  <p className="text-slate-400 text-xs leading-relaxed mb-6 font-sans">
                    {item.desc}
                  </p>

                  <div className="space-y-2 pt-4 border-t border-white/[0.04]">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-2">
                      Key Deliverables:
                    </span>
                    {item.deliverables.map((d, i) => (
                      <div key={i} className="flex items-start gap-2 text-[11px] text-slate-300 font-sans">
                        <Check className="w-3.5 h-3.5 text-violet-400 shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/[0.06]">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-between w-full text-xs font-mono text-slate-300 group-hover:text-white transition-colors"
                  >
                    <span>Request Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-violet-400 group-hover:translate-x-1 transition-transform" />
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
