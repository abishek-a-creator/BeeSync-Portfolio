import React, { useState } from 'react';
import { 
  Terminal, 
  Brain, 
  Layout, 
  Server, 
  Database, 
  Wrench, 
  Sparkles,
  Layers
} from 'lucide-react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('ALL');

  const categories = [
    { id: 'ALL', label: 'ALL SKILLS' },
    { id: 'PROGRAMMING', label: 'PROGRAMMING' },
    { id: 'AI_ML', label: 'AI / ML' },
    { id: 'FRONTEND', label: 'FRONTEND' },
    { id: 'BACKEND', label: 'BACKEND' },
    { id: 'DATABASE', label: 'DATABASE' },
    { id: 'TOOLS', label: 'TOOLS' },
  ];

  const skillGroups = [
    {
      category: 'PROGRAMMING',
      title: 'Programming Languages',
      icon: Terminal,
      skills: [
        { name: 'C++', level: 'Algorithmic Core', rating: '95%', desc: 'Vector matrix operations, memory optimization, low-latency computational logic.' },
        { name: 'Python', level: 'AI & Data Science', rating: '92%', desc: 'Data modeling, neural networks, data structures, scientific computing.' },
        { name: 'JavaScript', level: 'ES6+ & Full-Stack', rating: '90%', desc: 'Asynchronous workflows, modern DOM manipulation, event-driven pipelines.' },
        { name: 'HTML', level: 'Semantic Markup', rating: '96%', desc: 'Accessible web architecture, SEO metadata, web standards.' },
        { name: 'CSS', level: 'Styling & Layouts', rating: '94%', desc: 'Responsive layouts, Flexbox, CSS Grid, custom properties.' },
      ]
    },
    {
      category: 'AI_ML',
      title: 'AI & Machine Learning',
      icon: Brain,
      skills: [
        { name: 'Machine Learning', level: 'Supervised & Unsupervised', rating: '92%', desc: 'Classification, Regression, Clustering, Random Forests, feature engineering.' },
        { name: 'Artificial Intelligence', level: 'Heuristic Systems', rating: '95%', desc: 'Multi-factor similarity scoring, candidate ranking algorithms.' },
        { name: 'Data Science', level: 'Exploratory Modeling', rating: '90%', desc: 'Hypothesis testing, pattern identification, statistical analysis.' },
        { name: 'Data Analysis', level: 'Metrics & Telemetry', rating: '91%', desc: 'KPI tracking, data transformation, distribution calculations.' },
      ]
    },
    {
      category: 'FRONTEND',
      title: 'Frontend Engineering',
      icon: Layout,
      skills: [
        { name: 'React', level: 'Component Systems', rating: '94%', desc: 'Custom hooks, state management, SPA architecture, performance profiling.' },
        { name: 'JavaScript', level: 'Client-Side Logic', rating: '90%', desc: 'Dynamic interactivity, asynchronous state handling, API consumption.' },
        { name: 'HTML', level: 'Structure & Accessibility', rating: '96%', desc: 'Clean semantic structure, keyboard navigation, accessible forms.' },
        { name: 'CSS', level: 'Responsive UI Design', rating: '94%', desc: 'Dark theme palettes, glassmorphism systems, zero layout shift.' },
      ]
    },
    {
      category: 'BACKEND',
      title: 'Backend Engineering',
      icon: Server,
      skills: [
        { name: 'Node.js', level: 'Server Runtime', rating: '89%', desc: 'RESTful API servers, middleware, asynchronous event loops, modular routing.' },
      ]
    },
    {
      category: 'DATABASE',
      title: 'Database Systems',
      icon: Database,
      skills: [
        { name: 'SQL', level: 'Relational Database', rating: '88%', desc: 'Schema design, complex queries, joins, relational constraints, indexing.' },
        { name: 'MongoDB', level: 'Document Store', rating: '86%', desc: 'JSON document modeling, aggregation pipelines, collection management.' },
      ]
    },
    {
      category: 'TOOLS',
      title: 'Developer Tools',
      icon: Wrench,
      skills: [
        { name: 'Git', level: 'Version Control', rating: '92%', desc: 'Branching, commit history, merges, rebasing, atomic workflows.' },
        { name: 'GitHub', level: 'Collaboration & Repos', rating: '94%', desc: 'Repository management, Pull Request workflows, issue tracking.' },
        { name: 'VS Code', level: 'Primary IDE', rating: '98%', desc: 'Integrated debugging, workspace configuration, productivity extensions.' },
      ]
    }
  ];

  const filteredGroups = activeCategory === 'ALL' 
    ? skillGroups 
    : skillGroups.filter(g => g.category === activeCategory);

  return (
    <section id="skills" className="py-24 lg:py-32 relative tech-grid overflow-hidden border-t border-white/[0.05]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[170px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-mono font-semibold text-violet-300 uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SKILLS & CAPABILITIES</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              TECHNICAL <span className="text-gradient-violet">EXPERTISE</span>
            </h2>
            
            <p className="text-slate-400 text-base leading-relaxed font-sans">
              Organized technical competencies across programming, artificial intelligence, frontend, backend, databases, and developer tooling.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-violet-600/30 text-white border border-violet-500/50 shadow-[0_0_12px_rgba(139,92,246,0.3)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Groups Grid */}
        <div className="space-y-10">
          {filteredGroups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <div key={group.category} className="space-y-4">
                
                {/* Group Heading */}
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-violet-400">
                    <GroupIcon className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-slate-200 font-sans tracking-wide">
                    {group.title}
                  </h3>
                  <div className="h-px flex-1 bg-white/[0.06] ml-2"></div>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name + group.category}
                      className="glass-card-interactive rounded-xl p-5 border border-white/[0.07] hover:border-violet-500/30 bg-[#080B18]/70 flex flex-col justify-between group"
                    >
                      <div>
                        {/* Skill Top Bar */}
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-violet-400"></div>
                            <h4 className="text-sm font-bold text-white font-sans group-hover:text-violet-300 transition-colors">
                              {skill.name}
                            </h4>
                          </div>
                          <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06]">
                            {skill.level}
                          </span>
                        </div>

                        {/* Description */}
                        <p className="text-slate-400 text-xs leading-relaxed mb-4">
                          {skill.desc}
                        </p>
                      </div>

                      {/* Proficiency Bar */}
                      <div className="space-y-1.5 pt-2 border-t border-white/[0.04]">
                        <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                          <span>Proficiency Index</span>
                          <span className="text-violet-300 font-semibold">{skill.rating}</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-violet-600 via-indigo-500 to-blue-500 rounded-full transition-all duration-1000"
                            style={{ width: skill.rating }}
                          ></div>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
