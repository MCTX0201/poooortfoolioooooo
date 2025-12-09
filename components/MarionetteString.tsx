import React, { useState, useRef, useEffect } from 'react';
import { ArrowDown } from 'lucide-react';

interface MarionetteStringProps {
  children: React.ReactNode;
  length?: string; // e.g. "100px" or "10vh"
  className?: string;
  swayIntensity?: 'light' | 'medium' | 'heavy';
  lineColor?: string;
  interactive?: boolean;
  onPullTrigger?: () => void;
  pullThreshold?: number; // Distance in px to trigger action
}

const MarionetteString: React.FC<MarionetteStringProps> = ({ 
  children, 
  length = '100px', 
  className = '',
  swayIntensity = 'medium',
  lineColor = 'bg-ink-black',
  interactive = true,
  onPullTrigger,
  pullThreshold = 120
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isTriggerReady, setIsTriggerReady] = useState(false);
  
  // Physics state
  const pRef = useRef({ x: 0, y: 0 }); // Position ref for sync
  const vRef = useRef({ x: 0, y: 0 }); // Velocity ref
  const rafRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);
  
  const contentRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number, y: number } | null>(null);

  // Determine sway class
  const swayClass = swayIntensity === 'light' ? 'animate-[sway_8s_ease-in-out_infinite]' 
    : swayIntensity === 'medium' ? 'animate-[sway_6s_ease-in-out_infinite]' 
    : 'animate-[sway_4s_ease-in-out_infinite]';

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const startSpringAnimation = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    lastTimeRef.current = performance.now();

    const loop = (time: number) => {
      // Cap delta time to prevent explosion on tab switch
      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.1); 
      lastTimeRef.current = time;

      // Spring physics constants
      const stiffness = 120; // Tension
      const damping = 12;    // Friction (lower = more bouncy)
      const mass = 1;

      // Calculate forces for X
      const Fx = -stiffness * pRef.current.x;
      const ax = Fx / mass;
      vRef.current.x += ax * dt;
      vRef.current.x *= (1 - damping * dt);
      pRef.current.x += vRef.current.x * dt;

      // Calculate forces for Y
      const Fy = -stiffness * pRef.current.y;
      const ay = Fy / mass;
      vRef.current.y += ay * dt;
      vRef.current.y *= (1 - damping * dt);
      pRef.current.y += vRef.current.y * dt;

      // Snap to zero if energy is very low
      if (Math.abs(pRef.current.x) < 0.5 && Math.abs(pRef.current.y) < 0.5 && 
          Math.abs(vRef.current.x) < 5 && Math.abs(vRef.current.y) < 5) {
         pRef.current = { x: 0, y: 0 };
         vRef.current = { x: 0, y: 0 };
         setPosition({ x: 0, y: 0 });
         return;
      }

      setPosition({ ...pRef.current });
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
  };

  // Pointer Down: Start Drag
  const handlePointerDown = (e: React.PointerEvent) => {
    if (!interactive) return;
    e.preventDefault();
    e.stopPropagation();
    
    // Stop physics
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    
    setIsDragging(true);
    // Start dragging from the CURRENT position (which might be mid-bounce)
    dragStartRef.current = { x: e.clientX - pRef.current.x, y: e.clientY - pRef.current.y };
    
    (e.target as Element).setPointerCapture(e.pointerId);
  };

  // Pointer Move: Update Position
  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !dragStartRef.current) return;
    e.preventDefault();

    const newX = e.clientX - dragStartRef.current.x;
    const newY = e.clientY - dragStartRef.current.y;

    // Check triggers
    if (onPullTrigger) {
       if (newY > pullThreshold && !isTriggerReady) {
         setIsTriggerReady(true);
       } else if (newY <= pullThreshold && isTriggerReady) {
         setIsTriggerReady(false);
       }
    }

    // Elastic limit (clamping circle)
    const maxDist = 250;
    const dist = Math.sqrt(newX * newX + newY * newY);
    
    let finalX = newX;
    let finalY = newY;

    if (dist >= maxDist) {
      const angle = Math.atan2(newY, newX);
      finalX = Math.cos(angle) * maxDist;
      finalY = Math.sin(angle) * maxDist;
    }

    // Direct update without React batching lag for smoother drag? 
    // React state is fast enough here usually.
    pRef.current = { x: finalX, y: finalY };
    setPosition({ x: finalX, y: finalY });
  };

  // Pointer Up: Release and Spring Back
  const handlePointerUp = (e: React.PointerEvent) => {
    if (!interactive) return;
    
    // Trigger action
    if (isTriggerReady && onPullTrigger) {
      if (navigator.vibrate) navigator.vibrate(50);
      onPullTrigger();
    }

    setIsDragging(false);
    setIsTriggerReady(false);
    dragStartRef.current = null;
    
    // Instead of snapping to 0, start spring physics
    startSpringAnimation();
    
    (e.target as Element).releasePointerCapture(e.pointerId);
  };

  return (
    <div className={`relative flex flex-col items-center ${className} ${!isDragging ? swayClass : ''}`}>
      
      {/* Anchor Point */}
      <div className="w-3 h-3 rounded-full bg-theatre-red z-10 relative">
        <div className="absolute inset-0 bg-theatre-red animate-ping opacity-20"></div>
      </div>

      {/* The String (SVG Line) */}
      <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-[600px] h-[600px] pointer-events-none -z-10 overflow-visible"> 
        <svg width="100%" height="100%" overflow="visible">
          <line 
            x1="50%" 
            y1="0" 
            x2={`calc(50% + ${position.x}px)`} 
            y2={`calc(${length} + ${position.y}px + 6px)`} 
            stroke="currentColor" 
            strokeWidth={isTriggerReady ? 3 : 1.5}
            // Removed 'transition-all' to allow JS physics to drive it smoothly frame-by-frame
            className={`${isTriggerReady ? 'text-theatre-red' : lineColor.replace('bg-', 'text-')}`}
          />
        </svg>
      </div>

      {/* Spacers */}
      <div style={{ height: length }} className="w-px pointer-events-none opacity-0"></div>
      
      {/* The Puppet/Content */}
      <div 
        ref={contentRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        // Removed CSS transitions for transform
        className={`relative ${isDragging ? 'cursor-grabbing' : 'cursor-grab'} touch-none`}
        style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      >
        {/* Trigger Indicator */}
        {isDragging && onPullTrigger && (
           <div className={`absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-xs font-bold tracking-widest uppercase pointer-events-none transition-all duration-300 ${isTriggerReady ? 'text-theatre-red scale-110' : 'text-gray-400 opacity-50'}`}>
              {isTriggerReady ? (
                <span className="flex items-center gap-1 bg-white px-2 py-1 border border-theatre-red shadow-lg">
                  Release to Open
                </span>
              ) : (
                <span className="flex items-center gap-1">
                  <ArrowDown size={12} className="animate-bounce" /> Pull Down
                </span>
              )}
           </div>
        )}
        
        {children}
      </div>
    </div>
  );
};

export default MarionetteString;