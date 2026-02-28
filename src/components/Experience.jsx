import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      company: "Info Era Software Services Pvt. Ltd.",
      role: "Software Engineer",
      // duration: "June 2025 - Present",
      location: "Mohali, Chandigarh",
      desc: "Designing and maintaining dynamic web applications using React.js, Node.js, and MongoDB. Managing VPS deployments and integrating complex features like customized HR panels with biometric attendance systems."
    },
    {
      company: "Qodeways Pvt. Ltd.",
      role: "Software Developer",
      // duration: "Feb 2025 - May 2025",
      location: "Pune, Maharashtra",
      desc: "Worked on Next.js based applications, implementing server-side rendering (SSR) and dynamic routing for better SEO and high-performance user interfaces."
    },
        {
      company: "PG Tech Pvt. Ltd.",
      role: "Software Developer Intern",
      // duration: "Feb 2025 - May 2025",
      location: "Mohali, Chandigarh",
      desc: "Worked on Next.js based applications, implementing server-side rendering (SSR) and dynamic routing for better SEO and high-performance user interfaces."
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 relative overflow-hidden z-10">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[40%] h-[50%] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Work <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">Experience</span>
          </h2>
          <p className="text-slate-400 max-w-md italic border-l-2 border-blue-600 pl-4">
            My professional journey in software engineering.
          </p>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <div key={i} className="relative pl-8 md:pl-10 border-l-2 border-white/10 group">
              
              {/* Animated Timeline Dot */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-[#030712] group-hover:scale-150 group-hover:bg-cyan-400 transition-all duration-300 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
              
              {/* Glassmorphism Experience Card */}
              <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl group-hover:border-blue-500/30 group-hover:bg-white/[0.07] transition-all duration-500 backdrop-blur-sm relative overflow-hidden">
                {/* Subtle Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-3">
                    <h3 className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">{exp.role}</h3>
                    
                    {/* Duration Badge */}
                    <span className="inline-flex items-center justify-center gap-2 text-cyan-400 bg-cyan-400/10 px-4 py-1.5 rounded-full text-sm font-bold border border-cyan-400/20 w-max">
                      <Calendar size={14} /> {exp.duration}
                    </span>
                  </div>
                  
                  {/* Company & Location Info */}
                  <div className="flex flex-wrap items-center gap-4 text-slate-400 mb-6 text-sm font-semibold uppercase tracking-wider">
                    <span className="flex items-center gap-2 text-slate-300">
                      <Briefcase size={16} className="text-blue-400"/> {exp.company}
                    </span>
                    <span className="hidden md:inline text-slate-600">•</span>
                    <span className="flex items-center gap-2">
                      <MapPin size={16} /> {exp.location}
                    </span>
                  </div>
                  
                  <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                    "{exp.desc}"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;