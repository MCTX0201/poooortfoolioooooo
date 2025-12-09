import React, { useState } from 'react';
import MarionetteString from './MarionetteString';
import SectionDivider from './SectionDivider';
import { Project } from '../types';
import { X, ArrowRight } from 'lucide-react';

const projects: Project[] = [
  {
    id: 1,
    title: "Le Rouge",
    category: "Brand Identity",
    year: "2023",
    description: "A bold exploration of color psychology where we deconstructed the meaning of passion in the digital age. The project involved a complete rebrand, packaging design, and a digital campaign that went viral.",
    imageUrl: "https://picsum.photos/600/800?random=10"
  },
  {
    id: 2,
    title: "Silent Opera",
    category: "Web Design",
    year: "2024",
    description: "Digital storytelling for a modern opera house. We created an immersive web experience that reacts to sound input, allowing users to visualize their own voice as operatic waveforms.",
    imageUrl: "https://picsum.photos/600/800?random=11"
  },
  {
    id: 3,
    title: "Blue Velvet",
    category: "Art Direction",
    year: "2022",
    description: "Tactile experiences in a digital medium. This editorial campaign focused on the texture of sound and the visualization of touch, using 3D rendering to simulate fabric physics in real-time.",
    imageUrl: "https://picsum.photos/600/800?random=12"
  },
  {
    id: 4,
    title: "Clockwork",
    category: "Development",
    year: "2024",
    description: "Precision engineering for complex systems. A dashboard interface for a high-frequency trading platform, inspired by the intricate movements of mechanical watches.",
    imageUrl: "https://picsum.photos/600/800?random=13"
  }
];

const Works: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handlePullTrigger = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeProject = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="works" className="relative pt-48 pb-40 bg-off-white overflow-hidden min-h-screen z-10">
      
      {/* Section Header */}
      <div className="container mx-auto px-6 mb-24 text-center">
        <h2 className="font-serif text-5xl md:text-7xl text-theatre-blue relative inline-block">
          <span className="relative z-10">SELECTED WORKS</span>
          <div className="absolute -bottom-4 left-0 w-full h-4 bg-theatre-red opacity-40 -rotate-1 z-0"></div>
        </h2>
        <p className="font-body text-xl mt-6 text-gray-500 max-w-2xl mx-auto">
          Pull the strings to reveal the story.
        </p>
      </div>

      {/* The Gallery */}
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {projects.map((project, index) => {
            const stringLength = index % 2 === 0 ? '100px' : '200px'; 
            
            return (
              <MarionetteString 
                key={project.id} 
                length={stringLength} 
                swayIntensity="light"
                className="hover:z-50"
                lineColor="bg-theatre-blue" // Changed string color to blue
                onPullTrigger={() => handlePullTrigger(project)}
                pullThreshold={100}
              >
                <div className="group relative w-full bg-white border border-gray-200 shadow-xl overflow-hidden hover:scale-105 transition-transform duration-500 ease-out cursor-grab active:cursor-grabbing">
                  
                  {/* Card Content */}
                  <div className="aspect-[3/4] overflow-hidden relative pointer-events-none">
                     <div className="absolute inset-0 bg-theatre-red opacity-0 group-hover:opacity-20 transition-opacity z-10 mix-blend-multiply"></div>
                     <img 
                       src={project.imageUrl} 
                       alt={project.title} 
                       className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                     />
                     
                     {/* Hover Overlay */}
                     <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 bg-gradient-to-t from-theatre-blue/90 to-transparent">
                        <span className="text-white font-mono text-sm mb-1">{project.year}</span>
                        <h3 className="text-white font-serif text-2xl italic">{project.title}</h3>
                        <span className="text-blue-200 font-body text-sm">{project.category}</span>
                     </div>
                  </div>

                  {/* Mechanical joint decoration */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-theatre-blue border-2 border-white z-30"></div>
                </div>
              </MarionetteString>
            );
          })}

        </div>
      </div>
      
      {/* Bottom String Connection */}
      <div className="w-full h-[1px] bg-theatre-blue mt-20 opacity-20"></div>

      {/* Project Detail Overlay (Red Theme) */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex flex-col animate-curtain-drop bg-theatre-red text-off-white overflow-y-auto">
          
          {/* Close Button - Moved down to top-24 to avoid overlap with main nav menu */}
          <button 
            onClick={closeProject}
            className="absolute top-24 right-6 z-50 p-3 bg-white text-theatre-red rounded-full hover:bg-theatre-blue hover:text-white transition-colors group shadow-lg border-2 border-transparent hover:border-white"
            aria-label="Close Project"
          >
            <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
          </button>

          <div className="flex flex-col lg:flex-row min-h-screen">
            {/* Image Side */}
            <div className="w-full lg:w-1/2 h-[50vh] lg:h-auto relative overflow-hidden">
               <div className="absolute inset-0 bg-theatre-blue mix-blend-multiply opacity-30 z-10"></div>
               <img 
                 src={selectedProject.imageUrl} 
                 alt={selectedProject.title} 
                 className="w-full h-full object-cover"
               />
               
               {/* Decorative Lines */}
               <div className="absolute top-0 left-10 w-[1px] h-full bg-white opacity-20 z-20"></div>
               <div className="absolute top-0 right-10 w-[1px] h-full bg-white opacity-20 z-20"></div>
            </div>

            {/* Content Side */}
            <div className="w-full lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center relative bg-theatre-red">
               {/* Background Watermark */}
               <div className="absolute top-10 right-10 text-[20rem] font-serif leading-none opacity-10 text-black pointer-events-none select-none">
                 {selectedProject.id.toString().padStart(2, '0')}
               </div>

               <div className="relative z-10">
                 <div className="flex items-center gap-4 mb-6">
                   <span className="bg-white text-theatre-red px-3 py-1 font-mono text-xs tracking-widest uppercase font-bold">
                     {selectedProject.category}
                   </span>
                   <span className="text-red-100 font-mono text-xs tracking-widest">
                     {selectedProject.year}
                   </span>
                 </div>

                 <h2 className="font-serif text-6xl md:text-8xl mb-8 leading-[0.9]">
                   {selectedProject.title.split(' ').map((word, i) => (
                     <div key={i} className={i % 2 !== 0 ? 'ml-12 italic text-white opacity-80' : 'text-white'}>
                       {word}
                     </div>
                   ))}
                 </h2>

                 <div className="w-24 h-1 bg-white mb-12"></div>

                 <p className="font-body text-xl md:text-2xl leading-relaxed text-red-50 mb-12 max-w-xl">
                   {selectedProject.description}
                 </p>

                 <button className="group flex items-center gap-4 font-serif text-xl hover:text-white/80 transition-colors">
                   View Live Project <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                 </button>
               </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default Works;