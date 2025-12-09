import React from 'react';
import { Mail, Instagram, Twitter } from 'lucide-react';
import SectionDivider from './SectionDivider';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="relative bg-theatre-red text-off-white pt-48 pb-10 overflow-hidden z-20">
      
      {/* Transition: White to Red (Sharp Cut) */}
      {/* The color is #F8F8F8 (Off-white) because the sharp cut is an SVG shape at the top. 
          It looks like the previous white section has a sharp edge cutting into the red. */}
      <div className="absolute top-0 left-0 w-full -mt-1 z-30">
        <SectionDivider type="sharp-cut" color="#F8F8F8" className="rotate-180" />
      </div>

      {/* Large background gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/20 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          
          <div className="mb-12 relative">
             {/* The "Handle" of the marionette */}
             <div className="w-64 h-2 bg-off-white mb-8 mx-auto relative">
                <div className="absolute -left-1 -top-1 w-4 h-4 rounded-full bg-theatre-blue"></div>
                <div className="absolute -right-1 -top-1 w-4 h-4 rounded-full bg-theatre-blue"></div>
                <div className="absolute left-1/2 -translate-x-1/2 -top-10 w-[1px] h-10 bg-white/50"></div>
                
                {/* Strings going down to text */}
                <div className="absolute left-10 top-2 w-[1px] h-16 bg-white/50"></div>
                <div className="absolute right-10 top-2 w-[1px] h-16 bg-white/50"></div>
             </div>

             <h2 className="font-serif text-6xl md:text-8xl mb-6 mt-16 text-white drop-shadow-md">
               PULL THE STRINGS
             </h2>
          </div>

          <p className="font-body text-2xl max-w-xl mb-12 leading-relaxed opacity-90 text-red-50">
            Interested in a collaboration? Let's orchestrate something beautiful together.
          </p>

          <a 
            href="mailto:hello@marionette.com"
            className="group relative inline-flex items-center gap-3 px-12 py-4 bg-transparent border-2 border-off-white text-off-white hover:bg-white hover:text-theatre-red transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 font-serif text-xl tracking-widest uppercase">Start a Project</span>
          </a>

          <div className="mt-24 flex gap-8">
            <a href="#" className="hover:text-theatre-blue hover:scale-110 transition-all duration-300">
               <Instagram size={32} />
            </a>
            <a href="#" className="hover:text-theatre-blue hover:scale-110 transition-all duration-300">
               <Twitter size={32} />
            </a>
            <a href="#" className="hover:text-theatre-blue hover:scale-110 transition-all duration-300">
               <Mail size={32} />
            </a>
          </div>

          <div className="mt-24 w-full border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-body opacity-60">
            <p>&copy; 2024 Marionette Portfolio. All rights reserved.</p>
            <p>Designed with drama & code.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;