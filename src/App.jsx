import React from 'react';
import NetworkBackground from './components/NetworkBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import WhatIDo from './components/WhatIDo';
import BeeSyncFeatured from './components/BeeSyncFeatured';
import CaseStudy from './components/CaseStudy';
import CppEngine from './components/CppEngine';
import OtherProjects from './components/OtherProjects';
import Services from './components/Services';
import AILab from './components/AILab';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#050509] text-slate-100 overflow-x-hidden selection:bg-violet-600/30 selection:text-violet-200">
      {/* Background Interactive AI Canvas */}
      <NetworkBackground />

      {/* Floating Top Navigation */}
      <Navbar />

      {/* Main Content Layout */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <WhatIDo />
        <BeeSyncFeatured />
        <CaseStudy />
        <CppEngine />
        <OtherProjects />
        <Services />
        <AILab />
        <Contact />
      </main>

      {/* Enterprise Footer */}
      <Footer />
    </div>
  );
}
