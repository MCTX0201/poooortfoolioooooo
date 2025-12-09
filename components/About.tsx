import React, { useState } from 'react';
import { Target, Eye, Scissors, ChevronDown } from 'lucide-react';
import MarionetteString from './MarionetteString';

const About: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="about" className="relative pt-48 pb-32 bg-theatre-blue text-off-white overflow-hidden z-20">
      
      {/* Ambient Light/Texture */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-theatre-red opacity-20 blur-[120px] rounded-full pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-900 opacity-40 blur-[150px] rounded-full pointer-events-none"></div>

      {/* String decor lines */}
      <div className="absolute top-0 left-10 w-[1px] h-full bg-white opacity-10"></div>
      <div className="absolute top-0 right-20 w-[1px] h-full bg-theatre-red opacity-30"></div>
      <div className="absolute top-0 left-1/2 w-[1px] h-full bg-white opacity-10"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-20 items-start">
          
          {/* Text Content (Left) */}
          <div className="w-full md:w-1/2">
            
            {/* Hanging Title Trigger */}
            <div className="mb-12 relative z-50">
               <MarionetteString 
                 length="120px" 
                 swayIntensity="light" 
                 lineColor="bg-white"
                 onPullTrigger={() => setIsExpanded(!isExpanded)}
                 pullThreshold={60}
                 className="inline-flex items-center justify-center"
               >
                 <div className="relative group cursor-grab active:cursor-grabbing">
                    {/* Signboard */}
                    <div className="bg-off-white px-10 py-5 border-4 border-theatre-red shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform transition-transform group-hover:scale-105">
                       <h2 className="font-serif text-5xl md:text-7xl text-theatre-blue tracking-widest font-black m-0 leading-none">
                         PROFILE
                       </h2>
                       {/* Decorative Bolts */}
                       <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-theatre-red opacity-50"></div>
                       <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-theatre-red opacity-50"></div>
                       <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-theatre-red opacity-50"></div>
                       <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-theatre-red opacity-50"></div>
                    </div>
                    
                    {/* Number Badge */}
                    <div className="absolute -right-6 -top-6 bg-theatre-red text-white font-serif text-2xl w-16 h-16 flex items-center justify-center rounded-full border-4 border-theatre-blue z-10 shadow-lg rotate-12">
                       01
                    </div>

                    {/* Hint Text */}
                    <div className={`absolute left-0 right-0 -bottom-12 text-center transition-all duration-500 ${isExpanded ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                       <div className="flex flex-col items-center text-white/70 font-mono text-xs tracking-[0.3em] uppercase">
                          <ChevronDown className="animate-bounce mb-1" />
                          Pull to Reveal
                       </div>
                    </div>
                 </div>
               </MarionetteString>
            </div>
            
            {/* Expandable Content Container */}
            <div 
              className="transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] overflow-hidden origin-top"
              style={{
                maxHeight: isExpanded ? '1000px' : '0px',
                opacity: isExpanded ? 1 : 0,
                transform: isExpanded ? 'translateY(0)' : 'translateY(-20px)',
                filter: isExpanded ? 'blur(0)' : 'blur(10px)'
              }}
            >
                <div className="space-y-8 font-body text-xl leading-relaxed text-blue-100 pt-4">
                  <p>
                    <span className="text-4xl float-left mr-2 mt-[-10px] font-serif text-white">L</span>
                    ike a marionette, design is about control, precision, and the invisible threads that connect emotion to visual experience. I manipulate pixels and vectors to perform on the digital stage.
                  </p>
                  <p>
                    With a background in fine arts and digital media, my work bridges the gap between classic elegance and modern interactivity. I believe in tension, release, and the drama of whitespace.
                  </p>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-blue-800 pt-8">
                  <div className="text-center group">
                    <Target className="w-8 h-8 mx-auto mb-4 text-theatre-red group-hover:scale-110 transition-transform" />
                    <h3 className="font-serif text-lg">Strategy</h3>
                  </div>
                  <div className="text-center group">
                    <Eye className="w-8 h-8 mx-auto mb-4 text-white group-hover:scale-110 transition-transform" />
                    <h3 className="font-serif text-lg">Vision</h3>
                  </div>
                  <div className="text-center group">
                    <Scissors className="w-8 h-8 mx-auto mb-4 text-blue-200 group-hover:scale-110 transition-transform" />
                    <h3 className="font-serif text-lg">Craft</h3>
                  </div>
                </div>
            </div>
          </div>

          {/* Visual Content (Right) - Keeping as provided */}
          <div className="w-full md:w-1/2 relative h-[600px] flex justify-center items-center">
             {/* Background Circle */}
             <div className="absolute w-96 h-96 rounded-full border border-blue-700/50 animate-[spin_20s_linear_infinite]"></div>
             
             {/* Collage Elements */}
             <div className="absolute top-10 right-10 w-64 h-80 bg-theatre-red transform rotate-6 z-0 mix-blend-multiply opacity-80"></div>
             
             <div className="absolute top-0 left-10 z-10 animate-sway">
               <div className="w-[1px] h-20 bg-white mx-auto"></div>
               <img src="https://picsum.photos/300/400?random=2" className="border-4 border-white w-64 grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl" alt="Profile Detail" />
             </div>

             <div className="absolute bottom-10 right-10 z-20 animate-sway-delayed">
                <div className="w-[1px] h-32 bg-theatre-red mx-auto relative bottom-32"></div>
                <div className="bg-theatre-red text-white p-6 font-serif text-2xl font-bold border-2 border-white -mt-32 shadow-xl">
                  EST. 1996
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;