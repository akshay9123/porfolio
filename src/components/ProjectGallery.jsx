import React, { useState } from 'react';
import { projectsData } from '../data/projectsData';
import { X, ChevronRight, Cpu, Layout } from 'lucide-react';

const ProjectGallery = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Featured <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-md italic border-l-2 border-blue-600 pl-4">
            Solving business problems through code.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <div 
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="bg-white/5 border border-white/10 group rounded-3xl overflow-hidden hover:border-blue-500/40 transition-all duration-500 cursor-pointer backdrop-blur-md"
            >
              {/* Card Image Preview */}
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={project.images[0].url} 
                  alt={project.title}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                  onError={(e) => { e.target.src = "https://placehold.co/600x400/1e293b/white?text=Project+Preview"; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-80"></div>
              </div>

              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.slice(0, 3).map((tech, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-wider font-bold bg-white/10 text-slate-300 px-2 py-1 rounded border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition">{project.title}</h3>
                <p className="text-slate-400 text-sm line-clamp-2 mb-4">{project.overview}</p>
                <div className="flex items-center text-blue-400 font-semibold text-sm">
                  View Case Study <ChevronRight size={16} className="ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL - THE CASE STUDY VIEW */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xl bg-black/80">
          <div className="bg-[#0f172a] border border-white/10 w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl relative shadow-2xl">
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute right-6 top-6 p-2 bg-white/5 rounded-full hover:bg-red-500/20 hover:text-red-400 text-slate-400 transition z-10"
            >
              <X size={20} />
            </button>
            
            <div className="p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-black mb-4 text-white">{selectedProject.title}</h2>
              <div className="flex flex-wrap gap-2 mb-10">
                {selectedProject.techStack.map((tech, i) => (
                  <span key={i} className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-xs font-bold border border-blue-500/30">
                    {tech}
                  </span>
                ))}
              </div>

              {/* NEW: Screenshots with Captions */}
              <div className="mb-12 space-y-8">
                <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-2">System Interface & Logic</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {selectedProject.images.map((imgObj, i) => (
                    <div key={i} className="flex flex-col gap-3 group">
                      <div className="border border-white/10 rounded-xl overflow-hidden bg-[#030712] shadow-lg relative">
                        <img 
                          src={imgObj.url} 
                          alt={`Screenshot ${i+1}`} 
                          className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition duration-500" 
                          onError={(e) => { e.target.src = `https://placehold.co/600x400/1e293b/white?text=Screenshot+${i+1}`; }}
                        />
                      </div>
                      {/* Caption Text */}
                      <p className="text-slate-400 text-sm leading-relaxed border-l-2 border-blue-500/50 pl-3">
                        {imgObj.caption}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Details */}
              <div className="grid md:grid-cols-3 gap-8 border-t border-white/10 pt-8">
                <div className="md:col-span-2">
                  <h4 className="font-bold text-lg mb-3 text-white">Project Overview</h4>
                  <p className="text-slate-400 mb-8 leading-relaxed">"{selectedProject.overview}"</p>
                  
                  <h4 className="font-bold text-lg mb-3 text-white">Core Functionalities</h4>
                  <ul className="grid grid-cols-1 gap-3">
                    {selectedProject.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-300 text-sm bg-white/5 p-4 rounded-xl border border-white/5">
                        <div className="mt-1 text-blue-400"><Cpu size={14} /></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-blue-900/20 to-transparent p-6 rounded-2xl border border-blue-500/20">
                    <h4 className="font-bold text-white mb-4 flex items-center gap-2 text-sm"><Layout size={16} className="text-blue-400"/> Development Context</h4>
                    <p className="text-xs text-slate-400 mb-1">Company:</p>
                    <p className="text-sm font-semibold text-slate-200 mb-4">Info Era Software Services</p>
                    <p className="text-xs text-slate-400 mb-1">Role:</p>
                    <p className="text-sm font-semibold text-slate-200">Software Engineer / Full Stack</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectGallery;