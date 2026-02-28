import React, { useState, useEffect } from 'react';
import { Mail, Github, Linkedin, Sparkles, Code2, Server, Smartphone, Atom, ChevronDown } from 'lucide-react';
import profileImage from '../assets/profile.jpg';

const Hero = ({ openContactModal }) => {
  // Infinite Typewriter State
  const [text, setText] = useState("");
  const fullText = "Rishikesh Raj";
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  // Infinite Typewriter Logic
  useEffect(() => {
    const handleTyping = () => {
      if (!isDeleting && text.length < fullText.length) {
        // Aage Type karna
        setText(fullText.substring(0, text.length + 1));
        setTypingSpeed(150); // Typing speed
      } else if (isDeleting && text.length > 0) {
        // Mitana (Backspace)
        setText(fullText.substring(0, text.length - 1));
        setTypingSpeed(100); // Mitane ki speed thodi fast rakhi hai
      } else if (!isDeleting && text.length === fullText.length) {
        // Pura type hone ke baad thodi der rukna (Pause)
        setTypingSpeed(2000); // 2 second ka pause
        setIsDeleting(true);
      } else if (isDeleting && text.length === 0) {
        // Pura mitne ke baad wapas shuru karna
        setIsDeleting(false);
        setTypingSpeed(500); // Shuru karne se pehle aadhe second ka pause
      }
    };

    const timeout = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timeout);
  }, [text, isDeleting, typingSpeed]);

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden px-6 md:-mt-20">
      
      {/* Background Glows */}
      <div className="absolute top-[15%] left-[5%] w-[40%] h-[40%] bg-blue-600/20 blur-[130px] rounded-full pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-[10%] right-[5%] w-[40%] h-[40%] bg-cyan-600/15 blur-[130px] rounded-full pointer-events-none mix-blend-screen"></div>

      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-center gap-12 md:gap-20 relative z-10 w-full">
        
        {/* ================= LEFT SIDE: TEXT CONTENT ================= */}
        <div className="text-center md:text-left mt-8 md:mt-0 flex-1">
          
          <div className="inline-flex items-center justify-center md:justify-start gap-2 px-4 py-2 rounded-full bg-slate-800/40 border border-slate-700/50 text-cyan-400 text-sm font-medium mb-8 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.15)] w-max mx-auto md:mx-0">
            <Sparkles size={16} className="animate-pulse text-blue-400" /> 
            Available for New Opportunities
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-white leading-[1.1] min-h-[140px] md:min-h-[160px]">
            <span className="block text-3xl md:text-4xl text-slate-400 font-light mb-2">Hi there, I'm</span>
            {/* Typewriter text */}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 pb-2">
              {text}
            </span>
            <span className="animate-pulse border-r-4 border-cyan-400 ml-2 inline-block h-[0.9em] translate-y-2"></span>
          </h1>

          <p className="text-lg md:text-xl font-light text-slate-400 mb-10 max-w-xl leading-relaxed mx-auto md:mx-0">
            A <span className="text-cyan-400 font-medium">MERN Stack Engineer</span> crafting high-performance web applications, scalable backend APIs, and intelligent ERP systems.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-6">
            <button 
              onClick={openContactModal}
              className="group relative px-8 py-4 bg-blue-600 text-white rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:-translate-y-1 w-full sm:w-auto flex items-center justify-center gap-2 overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Mail size={20} className="relative z-10" /> 
              <span className="relative z-10">Let's Talk</span>
            </button>
            
            <div className="flex items-center gap-4">
              <a href="https://github.com/akshay9123" target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-400 transition-all text-slate-400 shadow-sm hover:-translate-y-1">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/rishikeshraj1/" target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-blue-400/50 hover:bg-blue-400/10 hover:text-blue-400 transition-all text-slate-400 shadow-sm hover:-translate-y-1">
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center md:justify-start gap-3 text-slate-500 hover:text-cyan-400 transition-colors">
            <Mail size={16} />
            <a href="mailto:akshayraj9123@gmail.com" className="font-mono text-sm tracking-widest">
              akshayraj9123@gmail.com
            </a>
          </div>
        </div>

        {/* ================= RIGHT SIDE: PROFILE IMAGE ================= */}
        <div className="relative group shrink-0 mx-auto md:mx-0 mt-10 md:mt-0">
          
          {/* Floating Tech Stack Labels */}
          <div className="absolute top-[5%] -left-[15%] md:-left-[20%] bg-[#0f172a]/90 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/10 shadow-[0_0_15px_rgba(6,182,212,0.2)] z-20 animate-[bounce_4s_infinite] flex items-center gap-2 hidden sm:flex">
            <Atom className="text-cyan-400" size={20} />
            <span className="text-slate-200 font-bold text-sm">React.js</span>
          </div>
          <div className="absolute top-[15%] -right-[15%] md:-right-[20%] bg-[#0f172a]/90 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/10 shadow-[0_0_15px_rgba(16,185,129,0.2)] z-20 animate-[bounce_5s_infinite_1s] flex items-center gap-2 hidden sm:flex">
            <Server className="text-emerald-400" size={20} />
            <span className="text-slate-200 font-bold text-sm">Node.js</span>
          </div>
          <div className="absolute bottom-[25%] -left-[10%] md:-left-[15%] bg-[#0f172a]/90 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/10 shadow-[0_0_15px_rgba(148,163,184,0.2)] z-20 animate-[bounce_4.5s_infinite_0.5s] flex items-center gap-2 hidden sm:flex">
            <Code2 className="text-slate-300" size={20} />
            <span className="text-slate-200 font-bold text-sm">Express.js</span>
          </div>
          <div className="absolute bottom-[5%] -right-[10%] md:-right-[15%] bg-[#0f172a]/90 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/10 shadow-[0_0_15px_rgba(168,85,247,0.2)] z-20 animate-[bounce_5.5s_infinite_1.5s] flex items-center gap-2 hidden sm:flex">
            <Smartphone className="text-purple-400" size={20} />
            <span className="text-slate-200 font-bold text-sm">React Native</span>
          </div>

          {/* Normal state me glow bilkul halka, hover karne pe bright */}
          <div className="absolute -inset-2 bg-gradient-to-tr from-blue-600 via-cyan-400 to-purple-500 rounded-full blur-[20px] opacity-10 group-hover:opacity-80 group-hover:blur-[40px] transition-all duration-1000"></div>
          
          {/* Profile Image Container */}
          <div className="w-72 h-72 md:w-[420px] md:h-[420px] rounded-full overflow-hidden border-4 border-[#030712] relative z-10 shadow-[0_0_50px_rgba(6,182,212,0.1)] group-hover:shadow-[0_0_50px_rgba(6,182,212,0.4)] transition-all duration-1000 bg-[#0f172a]">
            <img 
              src={profileImage}
              alt="Profile" 
              className="w-full h-full object-cover scale-105 group-hover:scale-100 transition duration-700"
              
            />
            <div className="absolute inset-0 rounded-full border border-white/10 pointer-events-none"></div>
          </div>
        </div>

      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 opacity-60 hover:opacity-100 transition-opacity cursor-pointer hidden md:flex">
        <span className="text-[10px] font-medium tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} className="animate-bounce" />
      </div>

    </section>
  );
};

export default Hero;