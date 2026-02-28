import React from 'react';
import { Code2, Server, Smartphone, Globe } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Globe size={28} className="text-blue-400 group-hover:text-cyan-300 transition-colors" />,
      skills: ["React.js", "Next.js", "Tailwind CSS", "JavaScript (ES6+)"]
    },
    {
      title: "Backend & Database",
      icon: <Server size={28} className="text-emerald-400 group-hover:text-emerald-300 transition-colors" />,
      skills: ["Node.js", "Express.js", "MongoDB", "RESTful APIs"]
    },
    {
      title: "Mobile App",
      icon: <Smartphone size={28} className="text-purple-400 group-hover:text-purple-300 transition-colors" />,
      skills: ["React Native"]
    },
    {
      title: "DevOps & Tools",
      icon: <Code2 size={28} className="text-orange-400 group-hover:text-orange-300 transition-colors" />,
      skills: ["VPS Deployment", "GitHub", "Postman", "VS Code"]
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden z-10">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Technical <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">Expertise</span>
          </h2>
          <p className="text-slate-400 max-w-md italic border-l-2 border-blue-600 pl-4">
            The core technologies I use to build scalable systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-blue-500/40 hover:bg-white/[0.07] transition-all duration-500 group backdrop-blur-sm relative overflow-hidden"
            >
              {/* Subtle gradient hover effect inside card */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-[#030712]/50 border border-white/5 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:border-blue-500/30 transition-all duration-500 shadow-lg">
                  {category.icon}
                </div>
                
                <h3 className="font-bold text-xl mb-6 text-white group-hover:text-blue-300 transition-colors">
                  {category.title}
                </h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span 
                      key={i} 
                      className="text-sm bg-[#030712]/50 border border-white/5 text-slate-300 px-3 py-1.5 rounded-xl group-hover:border-white/10 group-hover:text-white transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;