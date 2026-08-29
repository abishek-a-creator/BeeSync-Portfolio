import React from 'react';
import { Mail, ArrowUp, Layers, Terminal, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050509] border-t border-white/[0.08] relative overflow-hidden">
      
      {/* Subtle top ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-1 bg-gradient-to-r from-transparent via-violet-500/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06]">
          
          {/* Brand & Tagline */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600/30 to-blue-600/20 border border-violet-500/30 flex items-center justify-center p-1.5 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-violet-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="12 2 21.5 7.5 21.5 16.5 12 22 2.5 16.5 2.5 7.5 12 2" />
                  <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.4" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-sans">
                BEE<span className="text-violet-400">SYNC</span>
              </span>
            </div>

            <div className="text-xs font-mono tracking-widest text-violet-300 font-semibold uppercase">
              Find • Team Up • Achieve
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-md font-sans">
              An AI-powered teammate recommendation & collaboration system conceptualized and engineered by <strong className="text-slate-200">A.ABISHEK</strong>. Dedicated to building intelligent, scalable, and high-performance digital products.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono text-slate-300 uppercase tracking-wider font-semibold">
              Quick Links
            </div>
            <ul className="space-y-2 text-xs font-sans text-slate-400">
              <li>
                <a href="#home" className="hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">About</a>
              </li>
              <li>
                <a href="#experience" className="hover:text-white transition-colors">Experience</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-white transition-colors">Skills</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">Projects</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Services</a>
              </li>
              <li>
                <a href="#ailab" className="hover:text-violet-300 transition-colors font-mono">AI Lab (Interactive)</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Founder Identity & Socials */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono text-slate-300 uppercase tracking-wider font-semibold">
              Founder / Developer
            </div>

            <div className="space-y-1">
              <div className="text-sm font-bold text-white font-sans">
                A.ABISHEK
              </div>
              <div className="text-[11px] font-mono text-violet-400 font-semibold">
                AI / ML ENGINEER & FULL-STACK DEVELOPER
              </div>
              <div className="text-[10px] font-mono text-slate-500">
                B.Tech Artificial Intelligence & Data Science
              </div>
            </div>

            <div className="flex items-center gap-3 pt-3">
              <div
                className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300"
                aria-label="GitHub"
                title="GitHub connected"
              >
                <GithubIcon className="w-4 h-4" />
              </div>
              <div
                className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300"
                aria-label="LinkedIn"
                title="LinkedIn connected"
              >
                <LinkedinIcon className="w-4 h-4" />
              </div>
              <a
                href="#contact"
                className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300 hover:text-white transition-colors"
                aria-label="Email"
                title="Send direct email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div>
            © 2026 <span className="text-slate-300 font-medium">A.ABISHEK</span>. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <span className="text-slate-400">Engineered with React, Tailwind & C++ Architecture</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300 hover:text-white transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
