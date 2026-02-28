import React, { useState } from 'react';
import './index.css';
import Hero from './components/Hero';
import ProjectGallery from './components/ProjectGallery';
import Skills from './components/Skills';
import Experience from './components/Experience';
import ContactModal from './components/ContactModel'; 
import { Github, Linkedin, Mail, Heart } from 'lucide-react'; // Naye icons footer ke liye

function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    // 1. Smooth Scroll aur Relative container lagaya hai
    <div className="relative min-h-screen bg-[#030712] text-slate-300 font-sans selection:bg-blue-500/30 scroll-smooth">
      
      {/* 2. NAYA: Background Tech Grid Pattern (Ekdum subtle developer vibe) */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0"></div>

      {/* 3. NAYA: Floating "Pill" Navbar (Apple/Modern style) */}
      <header className="fixed top-6 w-full z-50 flex justify-center px-4">
        <nav className="bg-[#0f172a]/70 backdrop-blur-xl border border-white/10 px-6 md:px-8 py-3 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex items-center justify-between md:gap-12 transition-all duration-300 hover:border-white/20 hover:bg-[#0f172a]/90 w-full max-w-4xl">
          
          <a href="#" className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 hover:scale-105 transition-transform">
            RR.
          </a>
          
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-300">
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors">Experience</a>
            {/* <a href="/assets/rsume.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">Resume</a> */}
          </div>

          {/* Hire Me / Contact Button (Glow Effect ke sath) */}
          <button 
            onClick={() => setIsContactModalOpen(true)}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white px-6 py-2 rounded-full font-bold transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] text-sm whitespace-nowrap"
          >
            Hire Me
          </button>
        </nav>
      </header>

      {/* Main Content (Grid ke upar laane ke liye relative z-10) */}
      <main className="relative z-10 pt-24">
        <Hero openContactModal={() => setIsContactModalOpen(true)} />
        <Skills />
        <ProjectGallery />
        <Experience />
      </main>

      {/* 4. NAYA: Premium Deep Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-gradient-to-b from-[#030712] to-[#0a101f] pt-16 pb-8 mt-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          
          {/* Footer Logo & Bio */}
          <div>
            <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">RR.</span>
            <p className="text-slate-500 mt-3 text-sm max-w-sm leading-relaxed">
              A Software Engineer building high-performance MERN stack applications, robust ERP systems, and scalable backend APIs.
            </p>
          </div>

          {/* Social Icons floating list */}
          <div className="flex gap-4">
            <a href="https://github.com/akshay9123" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-blue-500/20 hover:text-blue-400 transition-all text-slate-400 border border-white/5 hover:border-blue-500/30 hover:-translate-y-1">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/rishikeshraj1/" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-blue-500/20 hover:text-blue-400 transition-all text-slate-400 border border-white/5 hover:border-blue-500/30 hover:-translate-y-1">
              <Linkedin size={20} />
            </a>
            <a href="mailto:akshayraj9123@gmail.com" className="p-3 bg-white/5 rounded-full hover:bg-blue-500/20 hover:text-blue-400 transition-all text-slate-400 border border-white/5 hover:border-blue-500/30 hover:-translate-y-1">
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Copyright & Made with Love */}
        <div className="max-w-6xl mx-auto px-6 mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 font-medium">
          <p>© 2026 Rishikesh Raj. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart size={14} className="text-red-500 animate-pulse" /> in India
          </p>
        </div>
      </footer>

      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />
    </div>
  );
}

export default App;