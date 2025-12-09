import React, { useEffect, useState } from 'react';

const ParallaxBackground: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Layer 1: Far Background Strings (Slow) */}
      <div 
        className="absolute inset-0 opacity-[0.05]"
        style={{ transform: `translateY(${-scrollY * 0.1}px)` }}
      >
        <div className="absolute left-[15%] top-[-20%] h-[150vh] w-[1px] bg-theatre-blue"></div>
        <div className="absolute left-[35%] top-[-10%] h-[150vh] w-[1px] bg-theatre-red"></div>
        <div className="absolute left-[85%] top-[-30%] h-[150vh] w-[1px] bg-theatre-blue"></div>
      </div>

      {/* Layer 2: Midground Elements (Medium) */}
      <div 
        className="absolute inset-0 opacity-[0.08]"
        style={{ transform: `translateY(${-scrollY * 0.2}px)` }}
      >
        <div className="absolute left-[60%] top-[10%] h-[150vh] w-[1px] bg-theatre-red"></div>
        <div className="absolute left-[25%] top-[50%] w-4 h-4 rounded-full border border-theatre-blue opacity-50"></div>
        <div className="absolute left-[80%] top-[20%] w-2 h-2 rounded-full bg-theatre-blue"></div>
      </div>

      {/* Layer 3: Floating Dust (Reverse/Float) */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{ transform: `translateY(${scrollY * 0.05}px)` }}
      >
         {/* Randomized floating specks */}
         <div className="absolute left-[10%] top-[40%] w-1 h-1 bg-theatre-blue animate-float"></div>
         <div className="absolute left-[90%] top-[15%] w-1 h-1 bg-theatre-red animate-sway"></div>
         <div className="absolute left-[50%] top-[80%] w-1 h-1 bg-theatre-blue animate-float animation-delay-2000"></div>
      </div>
    </div>
  );
};

export default ParallaxBackground;