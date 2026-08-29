import React from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Sparkles, 
  CheckCircle2, 
  ArrowUpRight, 
  BrainCircuit, 
  Camera, 
  CalendarDays, 
  LineChart,
  Lock,
  Clock
} from 'lucide-react';
import { GithubIcon } from './Icons';

export default function OtherProjects() {
  const projects = [
    {
      id: 'study-buddy',
      title: 'AI Study Buddy',
      badge: 'Academic Project / Concept',
      icon: BrainCircuit,
      color: 'from-violet-600 to-indigo-600',
      description: 'An intelligent learning assistant concept designed to help students organize learning activities and interact with AI-assisted study workflows.',
      technologies: ['Python', 'React', 'JavaScript', 'Machine Learning'],
      keyFeatures: [
        'AI-assisted study session structuring & topic breakdown',
        'Interactive learning queries & concept explanations',
        'Student progress tracking & review scheduling',
        'Clean responsive user interface'
      ],
      githubStatus: 'Repository in Development',
      demoStatus: 'Interactive Demo Available in AI Lab',
      demoLink: '#ailab'
    },
    {
      id: 'attendance',
      title: 'Smart Attendance System',
      badge: 'Software Project / Concept',
      icon: Camera,
      color: 'from-blue-600 to-cyan-600',
      description: 'A modern attendance management concept designed to simplify attendance tracking, records and reporting.',
      technologies: ['Python', 'JavaScript', 'React', 'SQL'],
      keyFeatures: [
        'Automated attendance logging & record storage',
        'Interactive administrative dashboard for reports',
        'Relational database schema for student attendance records',
        'Exportable CSV and analytical summary generation'
      ],
      githubStatus: 'Repository in Development',
      demoStatus: 'Demo Concept (Coming Soon)',
      demoLink: null
    },
    {
      id: 'event-planner',
      title: 'Campus Event Planner',
      badge: 'Web Application / Concept',
      icon: CalendarDays,
      color: 'from-indigo-600 to-purple-600',
      description: 'A responsive event management concept for discovering, organizing and managing campus activities.',
      technologies: ['React', 'JavaScript', 'Node.js', 'MongoDB'],
      keyFeatures: [
        'Campus activity discovery feed & calendar view',
        'Event registration management & attendee quotas',
        'MongoDB document schema for event metadata',
        'Responsive mobile-first event details layout'
      ],
      githubStatus: 'Repository in Development',
      demoStatus: 'Demo Concept (Coming Soon)',
      demoLink: null
    },
    {
      id: 'analytics-dash',
      title: 'Data Analytics Dashboard',
      badge: 'Analytics Project / Concept',
      icon: LineChart,
      color: 'from-emerald-600 to-teal-600',
      description: 'An interactive analytics dashboard concept for visualizing datasets, identifying trends and presenting actionable insights.',
      technologies: ['Python', 'JavaScript', 'React', 'SQL'],
      keyFeatures: [
        'Visual chart cards & trend identification metrics',
        'Categorical data filtering & dynamic summary computation',
        'Interactive statistical breakdowns & KPI cards',
        'Data table inspection with instant search'
      ],
      githubStatus: 'Repository in Development',
      demoStatus: 'Interactive Demo Available in AI Lab',
      demoLink: '#ailab'
    },
  ];

  return (
    <section id="projects" className="py-24 lg:py-32 relative tech-grid overflow-hidden border-t border-white/[0.05]">
      {/* Glow */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[170px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-mono font-semibold text-violet-300 uppercase tracking-widest">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>SOFTWARE & ACADEMIC PROJECTS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            PROJECT <span className="text-gradient-violet">SHOWCASE</span>
          </h2>
          
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed font-sans">
            A collection of engineering concepts and academic software applications combining machine learning, modern web technologies, and database design.
          </p>
        </div>

        {/* 2x2 Grid for Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj) => {
            const IconComponent = proj.icon;
            return (
              <div
                key={proj.id}
                className="glass-card-interactive rounded-2xl p-7 sm:p-8 border border-white/[0.08] hover:border-violet-500/40 bg-[#080B18]/80 flex flex-col justify-between group relative overflow-hidden"
              >
                <div>
                  {/* Card Header: Visual Icon & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3.5">
                      <div className={`p-3.5 rounded-2xl bg-gradient-to-tr ${proj.color} text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] group-hover:scale-105 transition-transform`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white font-sans group-hover:text-violet-200 transition-colors">
                          {proj.title}
                        </h3>
                        <span className="text-[11px] font-mono text-slate-400">
                          {proj.badge}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-6 font-sans">
                    {proj.description}
                  </p>

                  {/* Key Features */}
                  <div className="space-y-2 mb-6 p-4 rounded-xl bg-[#050509]/60 border border-white/[0.04]">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold block mb-2">
                      Key Capabilities & Features:
                    </span>
                    {proj.keyFeatures.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technologies */}
                  <div className="space-y-2 mb-6">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                      Technologies Applied:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {proj.technologies.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-xs font-mono text-slate-200 bg-white/[0.03] border border-white/[0.08] rounded-lg"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Actions: GitHub & Live Demo */}
                <div className="pt-6 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                  
                  {/* GitHub Button (clearly marked) */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-slate-400" title="Project repository currently in development">
                    <GithubIcon className="w-3.5 h-3.5 text-slate-400" />
                    <span>{proj.githubStatus}</span>
                  </div>

                  {/* Live Demo Action */}
                  {proj.demoLink ? (
                    <a
                      href={proj.demoLink}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/40 text-xs font-mono font-semibold text-violet-300 transition-colors"
                    >
                      <span>Try Interactive Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/[0.06] text-xs font-mono text-slate-500">
                      <Clock className="w-3 h-3" />
                      <span>{proj.demoStatus}</span>
                    </div>
                  )}

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
