import React from 'react';
import { Briefcase, GraduationCap, Cpu, Code2, Rocket, CheckCircle2, Terminal, Layers } from 'lucide-react';

export default function Experience() {
  const timeline = [
    {
      type: 'PROJECT EXPERIENCE',
      role: 'AI / ML & Full-Stack Developer',
      title: 'BeeSync — AI-Powered Team Goal Finder',
      category: 'Flagship Platform',
      icon: Rocket,
      accent: 'emerald',
      summary: 'Conceptualized, architected, and engineered BeeSync to solve student and developer team formation friction through multi-factor mathematical compatibility scoring.',
      highlights: [
        'Team recommendation logic & multi-factor weighted scoring algorithm',
        'Skill matching & semantic taxonomy extraction',
        'Project discovery & real-time goal mapping',
        'Compatibility scoring (Skill 50%, Interest 20%, Experience 15%, Role 15%)',
        'Interactive dashboard & telemetry visualization',
        'Frontend architecture with responsive React components'
      ],
      technologies: ['C++', 'React', 'JavaScript', 'Node.js', 'Python', 'Machine Learning', 'SQL']
    },
    {
      type: 'ACADEMIC PROJECT',
      role: 'Lead Developer & ML Engineer',
      title: 'AI Study Buddy',
      category: 'Adaptive Learning',
      icon: Cpu,
      accent: 'violet',
      summary: 'Developed an intelligent learning assistant designed to organize study sessions, summarize key concepts, and dynamically assess student comprehension.',
      highlights: [
        'AI-assisted study workflows & automated concept summarization',
        'Student-focused interface with accessible layout & dark theme',
        'Structured data organization for study notes and practice questions',
        'Interactive learning features with real-time feedback'
      ],
      technologies: ['Python', 'JavaScript', 'React', 'Machine Learning']
    },
    {
      type: 'SELF-DIRECTED DEVELOPMENT',
      role: 'Independent Software Engineer',
      title: 'Modern AI Web Applications',
      category: 'Full-Stack Ecosystem',
      icon: Code2,
      accent: 'blue',
      summary: 'Built production-grade, modular web applications exploring innovative human-AI interaction patterns, custom UI frameworks, and REST microservices.',
      highlights: [
        'Responsive web interfaces with glassmorphic styling and zero layout shift',
        'AI-focused product concepts & algorithmic simulations',
        'Data-driven UI components with real-time telemetry updates',
        'Reusable React component architectures with strict prop contracts'
      ],
      technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'Python']
    },
    {
      type: 'ACADEMIC FOUNDATION',
      role: 'Undergraduate Student',
      title: 'B.Tech in Artificial Intelligence & Data Science',
      category: 'Higher Education',
      icon: GraduationCap,
      accent: 'indigo',
      summary: 'Comprehensive engineering degree curriculum covering core mathematics, machine learning theory, algorithms, and distributed software systems.',
      highlights: [
        'Advanced study in Deep Learning, NLP, and Computer Vision foundations',
        'Algorithmic problem solving and data structures in C++',
        'Relational schema design, normalization, and SQL query optimization',
        'Statistical modeling, linear algebra, and multivariable calculus'
      ],
      technologies: ['AI / ML', 'C++', 'Python', 'SQL', 'Data Science', 'Linear Algebra']
    }
  ];

  return (
    <section id="experience" className="py-24 lg:py-32 relative tech-grid overflow-hidden border-t border-white/[0.05]">
      {/* Background glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-mono font-semibold text-violet-300 uppercase tracking-widest">
            <Briefcase className="w-3.5 h-3.5" />
            <span>PROJECT & ACADEMIC TIMELINE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            MY <span className="text-gradient-violet">EXPERIENCE</span>
          </h2>
          
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed font-sans">
            A transparent timeline of project engineering, academic achievements, and self-directed software development.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-white/[0.1] ml-4 md:ml-40 pl-8 md:pl-12 space-y-16">
          {timeline.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={item.title} className="relative group">
                
                {/* Timeline Node Point on Spine */}
                <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-7 h-7 rounded-full bg-[#080B18] border-2 border-violet-500 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.5)] group-hover:scale-125 group-hover:border-violet-400 transition-all duration-300">
                  <div className="w-2 h-2 rounded-full bg-violet-400"></div>
                </div>

                {/* Left Floating Category Badge (for desktop) */}
                <div className="hidden md:block absolute -left-56 top-1 text-right w-44">
                  <span className="text-xs font-mono font-bold text-violet-400 uppercase tracking-wider block">
                    {item.type}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    Phase 0{index + 1}
                  </span>
                </div>

                {/* Timeline Card */}
                <div className="glass-card-interactive rounded-2xl p-6 sm:p-8 border border-white/[0.08] hover:border-violet-500/30 transition-all">
                  
                  {/* Card Top Banner */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/[0.06]">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-300">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="md:hidden text-[10px] font-mono text-violet-400 uppercase font-bold mb-0.5">
                          {item.type}
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-white font-sans tracking-tight">
                          {item.title}
                        </h3>
                        <p className="text-xs font-mono text-slate-400">
                          Role: <span className="text-slate-200 font-semibold">{item.role}</span>
                        </p>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 text-[10px] font-mono uppercase bg-white/[0.04] text-slate-300 border border-white/[0.08] rounded-full">
                      {item.category}
                    </span>
                  </div>

                  {/* Summary */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-5 font-sans">
                    {item.summary}
                  </p>

                  {/* Key Contributions List */}
                  <div className="space-y-2 mb-6">
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                      Key Focus Areas & Deliverables:
                    </span>
                    {item.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                        <span className="leading-normal">{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technologies */}
                  <div className="space-y-2 pt-4 border-t border-white/[0.04]">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                      Technologies:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-[11px] font-mono text-slate-300 bg-white/[0.03] border border-white/[0.08] rounded-lg hover:border-violet-400/40 hover:text-white transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
