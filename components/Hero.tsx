import React, { useEffect, useState } from 'react';
import MarionetteString from './MarionetteString';

const Hero: React.FC = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffset(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex justify-center items-center z-10 bg-gradient-to-b from-blue-50/30 via-transparent to-red-50/30">
      
      {/* Subtle colorful atmospheric blurs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-theatre-blue opacity-5 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-theatre-red opacity-5 blur-[100px] rounded-full pointer-events-none"></div>

      {/* Background Typography (Parallax) */}
      <div 
        className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none mix-blend-multiply"
        style={{ transform: `translateY(${offset * 0.5}px)` }}
      >
        <h1 className="text-[20vw] font-serif font-black text-theatre-blue leading-none tracking-tighter">
          ARTIST
        </h1>
      </div>

      <div className="container mx-auto px-4 relative h-full flex justify-between items-start pt-20">
        
        {/* Left Hanging Text */}
        <MarionetteString length="30vh" delay={0.5} swayIntensity="light">
          <div className="bg-theatre-red text-off-white p-8 shadow-2xl border-2 border-theatre-red max-w-xs transform rotate-2 hover:rotate-0 transition-transform duration-500">
            <p className="font-body text-xl italic">"The world is a stage"</p>
          </div>
        </MarionetteString>

        {/* Center Main Title */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-20 mix-blend-darken">
          <h2 className="font-serif text-2xl md:text-4xl tracking-[0.3em] text-theatre-red mb-4">THE PORTFOLIO OF</h2>
          <h1 className="font-serif text-6xl md:text-9xl font-bold text-theatre-blue leading-[0.8]">
            CATHY<br/>ZHANG
          </h1>
          <p className="font-body text-xl mt-6 italic text-ink-black opacity-60">
            Creative Director & Visual Artist
          </p>
        </div>

        {/* Right Hanging Image */}
        <MarionetteString length="45vh" delay={0} swayIntensity="medium">
          <div className="relative group cursor-pointer hover:z-50">
             <div className="absolute inset-0 bg-theatre-red translate-x-2 translate-y-2 border border-theatre-red opacity-50"></div>
             <div className="relative bg-white border-2 border-theatre-blue p-2 w-48 md:w-64">
               <img 
                 src="https://picsum.photos/400/500?grayscale" 
                 alt="Portrait" 
                 className="w-full h-auto filter contrast-125 sepia-[0.3] hue-rotate-[190deg]"
               />
               <div className="mt-2 text-center font-serif text-sm font-bold text-theatre-blue">THE PUPPETEER</div>
             </div>
          </div>
        </MarionetteString>

      </div>
    </section>
  );
};

export default Hero;