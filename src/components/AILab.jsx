import React, { useState } from 'react';
import { 
  Sparkles, 
  Users, 
  Search, 
  FileText, 
  BarChart3, 
  Zap, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  RefreshCw, 
  Cpu, 
  BookOpen, 
  Layers, 
  Sliders,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';

export default function AILab() {
  const [activeTab, setActiveTab] = useState('matcher'); // matcher | skillgap | resume | analytics

  // ==========================================
  // 1. AI TEAM MATCHER STATE
  // ==========================================
  const [matcherSkills, setMatcherSkills] = useState(['Python', 'Machine Learning']);
  const [matcherProject, setMatcherProject] = useState('AI Healthcare Diagnostic Platform');
  const [matcherRole, setMatcherRole] = useState('AI / ML Engineer');
  const [matcherExp, setMatcherExp] = useState(3);
  const [matcherResult, setMatcherResult] = useState(null);
  const [isMatching, setIsMatching] = useState(false);

  const availableSkills = ['Python', 'C++', 'JavaScript', 'React', 'Node.js', 'SQL', 'Machine Learning', 'Data Science', 'MongoDB'];

  const toggleMatcherSkill = (skill) => {
    if (matcherSkills.includes(skill)) {
      setMatcherSkills(matcherSkills.filter(s => s !== skill));
    } else {
      setMatcherSkills([...matcherSkills, skill]);
    }
  };

  const handleRunMatch = () => {
    setIsMatching(true);
    setTimeout(() => {
      setIsMatching(false);
      setMatcherResult({
        candidateName: matcherRole === 'AI / ML Engineer' ? 'Sarah Chen' : matcherRole === 'Full-Stack Developer' ? 'Marcus Vance' : 'Alex Rivera',
        compatibility: 95,
        breakdown: {
          skill: 50,
          interest: 20,
          experience: 15,
          role: 10
        },
        matchedKeywords: matcherSkills,
        note: 'Calculated using BeeSync 4-factor multi-dimensional matrix heuristic.'
      });
    }, 500);
  };

  // ==========================================
  // 2. SKILL GAP ANALYZER STATE
  // ==========================================
  const [targetRole, setTargetRole] = useState('AI_ML');
  const [mySkills, setMySkills] = useState(['Python', 'JavaScript', 'SQL']);

  const roleRequirements = {
    AI_ML: {
      title: 'AI / ML Engineer',
      required: ['Python', 'Machine Learning', 'Data Science', 'TensorFlow / PyTorch', 'SQL', 'Mathematics & Linear Algebra'],
      recommendedPath: ['Deep Learning Specialization', 'Model Deployment & APIs (FastAPI)', 'Vector Database & Embeddings']
    },
    FULL_STACK: {
      title: 'Full-Stack Developer',
      required: ['JavaScript', 'React', 'Node.js', 'SQL', 'HTML / CSS', 'RESTful API Design'],
      recommendedPath: ['Database Normalization & Query Tuning', 'State Management & Performance Profiling', 'CI/CD Automation']
    },
    DATA_SCIENTIST: {
      title: 'Data Scientist',
      required: ['Python', 'SQL', 'Data Science', 'Data Analysis', 'Pandas & NumPy', 'Statistical Inference'],
      recommendedPath: ['Advanced Exploratory Data Analysis', 'A/B Testing Frameworks', 'Predictive Modeling & Feature Stores']
    }
  };

  const currentRoleReq = roleRequirements[targetRole];
  const matchedSkillsList = currentRoleReq.required.filter(r => mySkills.some(s => r.toLowerCase().includes(s.toLowerCase()) || s.toLowerCase().includes(r.toLowerCase())));
  const missingSkillsList = currentRoleReq.required.filter(r => !matchedSkillsList.includes(r));

  // ==========================================
  // 3. RESUME ANALYZER STATE
  // ==========================================
  const [resumeText, setResumeText] = useState('');
  const [resumeReport, setResumeReport] = useState(null);
  const [isAnalyzingResume, setIsAnalyzingResume] = useState(false);

  const sampleResume = `A.ABISHEK - AI / ML Engineer & Full-Stack Developer
Education: B.Tech in Artificial Intelligence & Data Science
Technical Skills: C++, Python, JavaScript, React, Node.js, SQL, Machine Learning, Data Science, Git
Projects:
1. BeeSync: AI-Powered Team Goal Finder & Teammate Recommendation System with C++ algorithmic core and React UI.
2. AI Study Buddy: Adaptive learning assistant with Python and Machine Learning.
3. Smart Attendance: Computer vision attendance tracking system with SQL.`;

  const handleAnalyzeResume = () => {
    if (!resumeText.trim()) return;
    setIsAnalyzingResume(true);
    setTimeout(() => {
      setIsAnalyzingResume(false);
      setResumeReport({
        score: 92,
        detectedKeywords: ['C++', 'Python', 'JavaScript', 'React', 'Node.js', 'SQL', 'Machine Learning', 'Data Science', 'Git', 'BeeSync'],
        missingKeywords: ['Docker / Containers', 'CI/CD Pipelines', 'Cloud Deployment (AWS/GCP)'],
        improvements: [
          'Quantify project outcomes with measured percentage gains (e.g. "reduced latency by 40%").',
          'Highlight experience with automated testing and API contracts.',
          'Format section headers with standard ATS-compliant tokens.'
        ]
      });
    }, 600);
  };

  // ==========================================
  // 4. DATA ANALYTICS DEMO STATE
  // ==========================================
  const [analyticsFilter, setAnalyticsFilter] = useState('ALL');
  const [metricMetricView, setMetricView] = useState('formationTime');

  const analyticsDatasets = {
    ALL: [
      { month: 'Jan', velocity: 14, matches: 38, successRate: 88 },
      { month: 'Feb', velocity: 11, matches: 54, successRate: 91 },
      { month: 'Mar', velocity: 8, matches: 72, successRate: 94 },
      { month: 'Apr', velocity: 5, matches: 96, successRate: 95 },
      { month: 'May', velocity: 4, matches: 128, successRate: 97 },
      { month: 'Jun', velocity: 3, matches: 142, successRate: 98 },
    ],
  };

  return (
    <section id="ailab" className="py-24 lg:py-36 relative tech-grid overflow-hidden border-t border-white/[0.08]">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-600/10 rounded-full blur-[180px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-mono font-bold text-violet-300 uppercase tracking-widest shadow-[0_0_20px_rgba(139,92,246,0.15)]">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>INTERACTIVE LABORATORY</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            AI <span className="text-gradient-violet">LAB</span>
          </h2>
          
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-sans">
            Interactive frontend demonstrations showcasing algorithmic logic, skill gap computation, client-side resume parsing, and telemetry analytics.
          </p>

          {/* Navigation Tabs for 4 Mini-Apps */}
          <div className="pt-4 flex flex-wrap justify-center gap-2">
            {[
              { id: 'matcher', label: '1. AI TEAM MATCHER', icon: Users },
              { id: 'skillgap', label: '2. SKILL GAP ANALYZER', icon: BookOpen },
              { id: 'resume', label: '3. RESUME ANALYZER', icon: FileText },
              { id: 'analytics', label: '4. DATA ANALYTICS DEMO', icon: BarChart3 },
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold transition-all ${
                    isActive
                      ? 'bg-violet-600 text-white shadow-[0_0_20px_rgba(109,40,217,0.5)] border border-violet-400/40'
                      : 'bg-white/[0.03] text-slate-400 hover:text-slate-200 border border-white/[0.08] hover:bg-white/[0.06]'
                  }`}
                >
                  <TabIcon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ============================================================ */}
        {/* MINI-APP CONTAINER */}
        {/* ============================================================ */}
        <div className="glass-card rounded-3xl p-6 sm:p-10 border border-white/[0.1] bg-[#080B18]/90 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
          
          {/* ============================================================ */}
          {/* APP 1: AI TEAM MATCHER */}
          {/* ============================================================ */}
          {activeTab === 'matcher' && (
            <div className="space-y-8 animate-fadeIn">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-violet-500/20 text-violet-300">
                      Frontend Demo
                    </span>
                    <h3 className="text-xl font-bold text-white font-sans">
                      AI Team Matcher Simulation
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 font-sans mt-1">
                    Select your project criteria below and click "TRY MATCH" to evaluate candidate compatibility.
                  </p>
                </div>

                <span className="text-xs font-mono text-slate-400 bg-white/[0.03] px-3 py-1 rounded-lg border border-white/[0.06]">
                  Simulated Heuristic Model
                </span>
              </div>

              {/* Controls */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Skills Multi-selector */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block">
                    1. Select Required Skills
                  </label>
                  <div className="flex flex-wrap gap-1.5 p-3 rounded-xl bg-[#050509] border border-white/[0.08] min-h-[100px]">
                    {availableSkills.map((skill) => {
                      const selected = matcherSkills.includes(skill);
                      return (
                        <button
                          key={skill}
                          onClick={() => toggleMatcherSkill(skill)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                            selected
                              ? 'bg-violet-600 text-white font-semibold shadow'
                              : 'bg-white/[0.04] text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {skill} {selected && '✓'}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Target Role */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block">
                    2. Preferred Teammate Role
                  </label>
                  <select
                    value={matcherRole}
                    onChange={(e) => setMatcherRole(e.target.value)}
                    className="w-full bg-[#050509] border border-white/[0.08] rounded-xl px-4 py-3 text-xs font-mono text-white focus:outline-none focus:border-violet-500"
                  >
                    <option value="AI / ML Engineer">AI / ML Engineer</option>
                    <option value="Full-Stack Developer">Full-Stack Developer</option>
                    <option value="Data Scientist">Data Scientist</option>
                    <option value="Systems Engineer (C++)">Systems Engineer (C++)</option>
                  </select>

                  <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block pt-3">
                    3. Project Type
                  </label>
                  <input
                    type="text"
                    value={matcherProject}
                    onChange={(e) => setMatcherProject(e.target.value)}
                    className="w-full bg-[#050509] border border-white/[0.08] rounded-xl px-4 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-violet-500"
                  />
                </div>

                {/* Experience & Run Button */}
                <div className="space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-mono text-slate-300">
                      <span>4. Experience Level</span>
                      <span className="text-violet-400 font-bold">{matcherExp}+ Years</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      value={matcherExp}
                      onChange={(e) => setMatcherExp(Number(e.target.value))}
                      className="w-full accent-violet-500 bg-white/10 rounded-lg cursor-pointer h-2"
                    />
                  </div>

                  <button
                    onClick={handleRunMatch}
                    disabled={isMatching}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-xs font-bold font-mono uppercase tracking-wider text-white shadow-[0_0_25px_rgba(109,40,217,0.4)] flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                  >
                    {isMatching ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Computing Vector Overlap...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 text-amber-300" />
                        <span>TRY MATCH</span>
                      </>
                    )}
                  </button>
                </div>

              </div>

              {/* Match Result Display */}
              {matcherResult && (
                <div className="p-6 rounded-2xl bg-[#050509] border border-violet-500/40 space-y-5 animate-fadeIn">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.06]">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        Calculated Match Result
                      </span>
                      <h4 className="text-lg font-bold text-white font-sans">
                        Candidate: {matcherResult.candidateName} — {matcherRole}
                      </h4>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-[10px] font-mono text-slate-400">COMPATIBILITY</div>
                        <div className="text-2xl font-extrabold font-mono text-violet-400">
                          {matcherResult.compatibility}% COMPATIBILITY
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 4 Factor Breakdown */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                      <div className="text-[11px] font-mono text-slate-400">Skill Match — 50%</div>
                      <div className="text-base font-bold font-mono text-violet-300 mt-1">48.5%</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                      <div className="text-[11px] font-mono text-slate-400">Interest Match — 20%</div>
                      <div className="text-base font-bold font-mono text-blue-300 mt-1">19.2%</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                      <div className="text-[11px] font-mono text-slate-400">Experience — 15%</div>
                      <div className="text-base font-bold font-mono text-indigo-300 mt-1">14.5%</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                      <div className="text-[11px] font-mono text-slate-400">Role Compatibility — 15%</div>
                      <div className="text-base font-bold font-mono text-emerald-300 mt-1">13.8%</div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 font-mono">
                    * {matcherResult.note}
                  </p>
                </div>
              )}

            </div>
          )}

          {/* ============================================================ */}
          {/* APP 2: SKILL GAP ANALYZER */}
          {/* ============================================================ */}
          {activeTab === 'skillgap' && (
            <div className="space-y-8 animate-fadeIn">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">
                      Career Roadmap Tool
                    </span>
                    <h3 className="text-xl font-bold text-white font-sans">
                      Skill Gap Analyzer
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 font-sans mt-1">
                    Select your target engineering role and current skills to compute missing competency areas and learning milestones.
                  </p>
                </div>
              </div>

              {/* Role Selector & Current Skills */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="space-y-3">
                  <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block">
                    Target Role:
                  </label>
                  <div className="flex flex-col gap-2">
                    {Object.entries(roleRequirements).map(([key, value]) => (
                      <button
                        key={key}
                        onClick={() => setTargetRole(key)}
                        className={`p-3.5 rounded-xl text-left text-xs font-mono font-semibold transition-all border ${
                          targetRole === key
                            ? 'bg-violet-600/20 border-violet-500/60 text-white ring-1 ring-violet-500/30'
                            : 'bg-white/[0.02] border-white/[0.06] text-slate-400 hover:text-white'
                        }`}
                      >
                        {value.title}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block">
                    Toggle Your Current Skills:
                  </label>
                  <div className="flex flex-wrap gap-2 p-4 rounded-xl bg-[#050509] border border-white/[0.08]">
                    {availableSkills.map((s) => {
                      const hasSkill = mySkills.includes(s);
                      return (
                        <button
                          key={s}
                          onClick={() => {
                            if (hasSkill) setMySkills(mySkills.filter(x => x !== s));
                            else setMySkills([...mySkills, s]);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                            hasSkill
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                              : 'bg-white/[0.04] text-slate-400 border border-white/[0.06]'
                          }`}
                        >
                          {s} {hasSkill ? '✓' : '+'}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Output Analysis Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/[0.06]">
                
                {/* Matched Skills */}
                <div className="p-5 rounded-2xl bg-[#050509] border border-emerald-500/20 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> Matched Skills ({matchedSkillsList.length})
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {matchedSkillsList.map((m) => (
                      <span key={m} className="px-2.5 py-1 text-xs font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-md">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Missing Skills (Skill Gaps) */}
                <div className="p-5 rounded-2xl bg-[#050509] border border-rose-500/20 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4" /> Skill Gaps To Bridge ({missingSkillsList.length})
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {missingSkillsList.map((m) => (
                      <span key={m} className="px-2.5 py-1 text-xs font-mono bg-rose-500/10 text-rose-300 border border-rose-500/20 rounded-md">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Recommended Learning Path */}
              <div className="p-5 rounded-2xl bg-violet-950/20 border border-violet-500/20 space-y-3">
                <span className="text-xs font-mono font-bold text-violet-300 uppercase tracking-wider flex items-center gap-2">
                  <BookOpen className="w-4 h-4" /> Recommended Learning Areas & Next Milestones
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {currentRoleReq.recommendedPath.map((step, idx) => (
                    <div key={step} className="p-3 rounded-xl bg-[#050509]/80 border border-white/[0.06] text-xs text-slate-300 font-sans">
                      <div className="text-[10px] font-mono text-violet-400 mb-1">Step 0{idx + 1}</div>
                      {step}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* ============================================================ */}
          {/* APP 3: RESUME ANALYZER (CLIENT-SIDE DEMO) */}
          {/* ============================================================ */}
          {activeTab === 'resume' && (
            <div className="space-y-8 animate-fadeIn">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                      100% Client-Side Privacy
                    </span>
                    <h3 className="text-xl font-bold text-white font-sans">
                      Resume & Keyword ATS Parser Demo
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 font-sans mt-1">
                    Paste resume text or click "Load Sample Resume" to simulate ATS keyword parsing and score generation.
                  </p>
                </div>

                <button
                  onClick={() => setResumeText(sampleResume)}
                  className="px-3.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-violet-300 transition-colors self-start sm:self-auto"
                >
                  Load Sample Resume
                </button>
              </div>

              {/* Textarea Input */}
              <div className="space-y-3">
                <textarea
                  rows={6}
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  placeholder="Paste resume content here..."
                  className="w-full bg-[#050509] border border-white/[0.1] rounded-2xl p-4 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-violet-500"
                ></textarea>

                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-mono text-slate-500">
                    No data is uploaded or sent to any server. Client-side evaluation only.
                  </span>
                  <button
                    onClick={handleAnalyzeResume}
                    disabled={isAnalyzingResume || !resumeText.trim()}
                    className="px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-mono font-bold text-white uppercase tracking-wider transition-all disabled:opacity-40"
                  >
                    {isAnalyzingResume ? 'Parsing...' : 'ANALYZE RESUME'}
                  </button>
                </div>
              </div>

              {/* Report View */}
              {resumeReport && (
                <div className="p-6 rounded-2xl bg-[#050509] border border-white/[0.08] space-y-6 animate-fadeIn">
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.06]">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase">Estimated ATS Match Score</span>
                      <div className="text-3xl font-extrabold font-mono text-emerald-400">
                        {resumeReport.score} <span className="text-sm text-slate-400">/ 100</span>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                      Strong AI & Engineering Match
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Detected Skills */}
                    <div className="space-y-2">
                      <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                        Detected Keywords & Skills:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {resumeReport.detectedKeywords.map((k) => (
                          <span key={k} className="px-2.5 py-1 text-xs font-mono bg-violet-500/10 text-violet-300 border border-violet-500/20 rounded-md">
                            {k}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Missing Keywords */}
                    <div className="space-y-2">
                      <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                        Recommended Additional Keywords:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {resumeReport.missingKeywords.map((k) => (
                          <span key={k} className="px-2.5 py-1 text-xs font-mono bg-amber-500/10 text-amber-300 border border-amber-500/20 rounded-md">
                            {k}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Improvement Suggestions */}
                  <div className="space-y-2 pt-4 border-t border-white/[0.06]">
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                      Actionable Optimization Suggestions:
                    </span>
                    <div className="space-y-2">
                      {resumeReport.improvements.map((imp, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-300 font-sans">
                          <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                          <span>{imp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* ============================================================ */}
          {/* APP 4: DATA ANALYTICS DEMO */}
          {/* ============================================================ */}
          {activeTab === 'analytics' && (
            <div className="space-y-8 animate-fadeIn">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                      Telemetry & Visualization
                    </span>
                    <h3 className="text-xl font-bold text-white font-sans">
                      Data Analytics & Metrics Demo
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 font-sans mt-1">
                    Visualizing simulated collaboration trends, team assembly velocity, and success metrics.
                  </p>
                </div>
              </div>

              {/* Top 3 KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-[#050509] border border-white/[0.08]">
                  <div className="text-xs font-mono text-slate-400">Average Match Latency</div>
                  <div className="text-2xl font-bold font-mono text-white mt-1">12.4 ms</div>
                  <div className="text-[10px] text-emerald-400 font-mono mt-0.5">Optimized via C++ logic</div>
                </div>

                <div className="p-4 rounded-xl bg-[#050509] border border-white/[0.08]">
                  <div className="text-xs font-mono text-slate-400">Team Assembly Velocity</div>
                  <div className="text-2xl font-bold font-mono text-violet-400 mt-1">3.2 Days</div>
                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">Down from 18 days manual</div>
                </div>

                <div className="p-4 rounded-xl bg-[#050509] border border-white/[0.08]">
                  <div className="text-xs font-mono text-slate-400">Satisfaction Rating</div>
                  <div className="text-2xl font-bold font-mono text-blue-400 mt-1">98.4%</div>
                  <div className="text-[10px] text-blue-300 font-mono mt-0.5">Teammate complementarity</div>
                </div>
              </div>

              {/* Visualized Bar Chart (Clean CSS Grid Chart) */}
              <div className="p-6 rounded-2xl bg-[#050509] border border-white/[0.08] space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-white/[0.06]">
                  <span className="text-xs font-mono text-slate-300 font-semibold uppercase">
                    Monthly Team Matches Computed
                  </span>
                  <span className="text-xs font-mono text-violet-400">6-Month Trend</span>
                </div>

                <div className="grid grid-cols-6 gap-3 items-end h-44 pt-4">
                  {analyticsDatasets.ALL.map((d) => (
                    <div key={d.month} className="flex flex-col items-center gap-2 h-full justify-end group">
                      <span className="text-[10px] font-mono text-slate-400 group-hover:text-white">
                        {d.matches}
                      </span>
                      <div
                        className="w-full max-w-[42px] bg-gradient-to-t from-violet-600 via-indigo-500 to-blue-500 rounded-t-lg group-hover:brightness-125 transition-all"
                        style={{ height: `${(d.matches / 150) * 100}%` }}
                      ></div>
                      <span className="text-[11px] font-mono text-slate-400">
                        {d.month}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
