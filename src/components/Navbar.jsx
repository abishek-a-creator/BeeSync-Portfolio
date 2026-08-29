import React, { useState, useEffect } from 'react';
import { Layers, Menu, X, ArrowUpRight, Sparkles, Terminal } from 'lucide-react';

export default function Navbar({ onOpenContactModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'services', 'ailab', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#about' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'SERVICES', href: '#services' },
    { label: 'AI LAB', href: '#ailab' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-3.5 bg-[#080B18]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)]'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a
              href="#home"
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600/30 to-blue-600/20 border border-violet-500/30 flex items-center justify-center p-2 transition-all duration-300 group-hover:border-violet-400 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]">
                <div className="w-2.5 h-2.5 rounded-full bg-violet-400 absolute top-1.5 right-1.5 animate-pulse"></div>
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 text-violet-400 group-hover:text-violet-300 transition-colors"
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
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold tracking-tight text-white font-sans group-hover:text-violet-200 transition-colors">
                    BEE<span className="text-violet-400 ml-1">SYNC</span>
                  </span>
                  <span className="text-xs font-mono text-slate-400">/</span>
                  <span className="text-xs font-mono font-semibold text-slate-300 hidden sm:inline">
                    A.ABISHEK
                  </span>
                </div>
                <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase hidden md:block">
                  AI / ML & Full-Stack Developer
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] rounded-full px-3.5 py-1.5 backdrop-blur-md">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`px-3 py-1.5 text-xs font-semibold tracking-wider font-sans rounded-full transition-all duration-200 ${
                      isActive
                        ? 'text-white bg-violet-600/30 border border-violet-500/50 shadow-[0_0_12px_rgba(139,92,246,0.3)]'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Right Action */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="#contact"
                className="relative inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold uppercase tracking-wider font-sans text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 rounded-full border border-violet-400/30 transition-all duration-300 shadow-[0_0_20px_rgba(109,40,217,0.35)] hover:shadow-[0_0_28px_rgba(139,92,246,0.6)] group"
              >
                <span>LET'S TALK</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white focus:outline-none"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#050509]/95 backdrop-blur-2xl lg:hidden flex flex-col justify-between pt-24 pb-8 px-6 border-b border-white/10 animate-fadeIn">
          <div className="flex flex-col gap-1.5">
            <div className="text-[11px] font-mono uppercase tracking-widest text-slate-500 mb-2 px-3">
              Navigation Menu
            </div>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeSection === link.href.substring(1)
                    ? 'text-white bg-violet-600/20 border border-violet-500/30'
                    : 'text-slate-300 hover:bg-white/[0.04]'
                }`}
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </a>
            ))}
          </div>

          <div className="pt-6 border-t border-white/[0.08] flex flex-col gap-3">
            <div className="flex items-center gap-3 px-2 text-xs font-mono text-slate-400">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              <span>Founder: A.ABISHEK • Available for Work</span>
            </div>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-center font-semibold text-sm tracking-wider uppercase text-white shadow-[0_0_24px_rgba(109,40,217,0.4)]"
            >
              LET'S TALK
            </a>
          </div>
        </div>
      )}
    </>
  );
}
