import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Works from './components/Works';
import Contact from './components/Contact';
import ParallaxBackground from './components/ParallaxBackground';
import { Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Scroll Progress Bar Logic
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-off-white selection:bg-theatre-red selection:text-white relative">
      
      {/* Global Parallax Background (Strings & Dust) */}
      <ParallaxBackground />

      {/* Fixed Navigation Bar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-6 mix-blend-difference text-white">
        <div className="font-serif font-bold text-2xl tracking-tighter">
          M / N
        </div>
        
        <button onClick={toggleMenu} className="focus:outline-none hover:rotate-90 transition-transform duration-300">
          {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </nav>

      {/* Progress Bar (The String) */}
      <div className="fixed right-6 top-0 h-full w-[2px] bg-gray-200 z-40 hidden md:block">
        <div 
          className="w-full bg-theatre-red transition-all duration-100 ease-out"
          style={{ height: `${scrollProgress * 100}%` }}
        >
          {/* Bobble at the end of the scroll string */}
          <div className="absolute -left-[3px] bottom-0 translate-y-full w-2 h-2 bg-theatre-red rounded-full"></div>
        </div>
      </div>

      {/* Full Screen Menu Overlay */}
      <div className={`fixed inset-0 bg-theatre-red z-40 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="h-full flex flex-col items-center justify-center space-y-8">
          {['HOME', 'ABOUT', 'WORKS', 'CONTACT'].map((item, idx) => (
             <a 
               key={item}
               href={item === 'HOME' ? '#' : `#${item.toLowerCase()}`}
               onClick={() => setIsMenuOpen(false)}
               className="font-serif text-6xl md:text-8xl text-off-white hover:text-ink-black hover:italic transition-all cursor-pointer relative group"
             >
               <span className="relative z-10">{item}</span>
               {/* Hover line effect */}
               <div className="absolute top-1/2 left-0 w-full h-[2px] bg-ink-black scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
             </a>
          ))}
        </div>
      </div>

      <main>
        <Hero />
        <About />
        <Works />
        <Contact />
      </main>

    </div>
  );
};

export default App;