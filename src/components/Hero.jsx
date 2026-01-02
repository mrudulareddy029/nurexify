import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function useSpotlight() {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return { ref, pos, opacity, handleMouseMove, handleMouseLeave };
}

const Hero = () => {
  const words = ["Enterprises", "Colleges", "Organizations", "Startups"];
  const [index, setIndex] = useState(0);

  const { 
    ref: h1Ref, 
    pos: h1Pos, 
    opacity: h1Opacity, 
    handleMouseMove: h1Move, 
    handleMouseLeave: h1Leave 
  } = useSpotlight();

  const { 
    ref: pRef, 
    pos: pPos, 
    opacity: pOpacity, 
    handleMouseMove: pMove, 
    handleMouseLeave: pLeave 
  } = useSpotlight();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    /* FIXED: Changed min-h to screen and added significant vertical padding */
    <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden relative min-h-screen flex items-center justify-center pt-32 pb-48">
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-30" style={{ background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(147, 51, 234, 0.1) 50%, transparent 70%)' }}></div>
        <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full opacity-25" style={{ background: 'radial-gradient(circle, rgba(147, 51, 234, 0.12) 0%, rgba(59, 130, 246, 0.08) 50%, transparent 70%)' }}></div>
        <div className="absolute top-20 left-20 w-40 h-40 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, rgba(34, 197, 94, 0.15) 0%, transparent 70%)' }}></div>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto text-center space-y-10">
          
          <div className="group relative cursor-default">
            <h1 
              ref={h1Ref}
              onMouseMove={h1Move}
              onMouseLeave={h1Leave}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight px-2 sm:px-0 transition-opacity duration-200"
              style={{
                backgroundImage: `
                  radial-gradient(circle 250px at ${h1Pos.x}px ${h1Pos.y}px, #3b82f6, transparent),
                  linear-gradient(to right, #111827, #111827)
                `,
                backgroundBlendMode: 'screen', 
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                WebkitTextFillColor: "transparent"
              }}
            >
              <span className="block w-full text-center">AI-Powered Platform for</span>
              
              <span className="block w-full text-center relative h-[1.2em] overflow-hidden perspective-[1000px]">
                <AnimatePresence mode="popLayout">
                  <motion.span 
                    key={words[index]}
                    initial={{ opacity: 0, rotateX: -90, y: 40 }}
                    animate={{ opacity: 1, rotateX: 0, y: 0 }}
                    exit={{ opacity: 0, rotateX: 90, y: -40 }}
                    transition={{ type: "spring", stiffness: 100, damping: 20, opacity: { duration: 0.3 } }}
                    className="absolute inset-0 flex justify-center items-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                    style={{ 
                      WebkitTextFillColor: "transparent", 
                      backgroundImage: "linear-gradient(to right, #2563eb, #9333ea)",
                      backgroundBlendMode: 'normal'
                    }} 
                  >
                    {words[index]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>
          </div>

          <div className="cursor-default">
            <p 
              ref={pRef}
              onMouseMove={pMove}
              onMouseLeave={pLeave}
              className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed"
              style={{
                backgroundImage: `
                  radial-gradient(circle 300px at ${pPos.x}px ${pPos.y}px, rgba(37, 99, 235, ${pOpacity}), transparent),
                  linear-gradient(to right, #4b5563, #4b5563)
                `,
                backgroundBlendMode: 'overlay',
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                WebkitTextFillColor: "transparent"
              }}
            >
              We help colleges and organizations with a 100% white-labeled AI app, 
              integrated AI courses, and full institutional support — from 
              digitalization to faculty training and placements — making every 
              institution future-ready.
            </p>
          </div>

          <p className="text-base sm:text-lg font-semibold text-blue-600 tracking-wide">
            Trusted by 1000+ Organizations | 1M+ Students
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:gap-4 lg:gap-6 px-3 sm:px-4 md:px-6 py-3 md:py-4 bg-gray-50/80 backdrop-blur-sm rounded-2xl border border-gray-100 max-w-4xl mx-auto">
            <span className="text-xs sm:text-sm font-semibold text-gray-500 whitespace-nowrap">
              Powered by
            </span>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {/* Microsoft */}
              <div className="flex items-center px-1 opacity-70 hover:opacity-100 transition-opacity cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="h-5 w-5">
                  <path fill="#F25022" d="M2 2h20v20H2z"></path>
                  <path fill="#7FBA00" d="M26 2h20v20H26z"></path>
                  <path fill="#00A4EF" d="M2 26h20v20H2z"></path>
                  <path fill="#FFB900" d="M26 26h20v20H26z"></path>
                </svg>
                <span className="ml-2 text-xs sm:text-sm font-bold text-gray-700">Microsoft</span>
              </div>
              {/* AWS */}
              <div className="flex items-center px-1 opacity-70 hover:opacity-100 transition-opacity cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="h-5 w-5">
                  <path fill="#252f3e" d="M13.527,21.529c0,0.597,0.064,1.08,0.176,1.435c0.128,0.355,0.287,0.742,0.511,1.161 c0.08,0.129,0.112,0.258,0.112,0.371c0,0.161-0.096,0.322-0.303,0.484l-1.006,0.677c-0.144,0.097-0.287,0.145-0.415,0.145 c-0.16,0-0.319-0.081-0.479-0.226c-0.224-0.242-0.415-0.5-0.575-0.758c-0.16-0.274-0.319-0.58-0.495-0.951 c-1.245,1.483-2.81,2.225-4.694,2.225c-1.341,0-2.411-0.387-3.193-1.161s-1.181-1.806-1.181-3.096c0-1.37,0.479-2.483,1.453-3.321 s2.267-1.258,3.911-1.258c0.543,0,1.102,0.048,1.692,0.129s1.197,0.21,1.836,0.355v-1.177c0-1.225-0.255-2.08-0.75-2.58 c-0.511-0.5-1.373-0.742-2.602-0.742c-0.559,0-1.133,0.064-1.724,0.21c-0.591,0.145-1.165,0.322-1.724,0.548 c-0.255,0.113-0.447,0.177-0.559,0.21c-0.112,0.032-0.192,0.048-0.255,0.048c-0.224,0-0.335-0.161-0.335-0.5v-0.79 c0-0.258,0.032-0.451,0.112-0.564c0.08-0.113,0.224-0.226,0.447-0.339c0.559-0.29,1.229-0.532,2.012-0.726 c0.782-0.21,1.612-0.306,2.49-0.306c1.9,0,3.289,0.435,4.183,1.306c0.878,0.871,1.325,2.193,1.325,3.966v5.224H13.527z M7.045,23.979c0.527,0,1.07-0.097,1.644-0.29c0.575-0.193,1.086-0.548,1.517-1.032c0.255-0.306,0.447-0.645,0.543-1.032 c0.096-0.387,0.16-0.855,0.16-1.403v-0.677c-0.463-0.113-0.958-0.21-1.469-0.274c-0.511-0.064-1.006-0.097-1.501-0.097 c-1.07,0-1.852,0.21-2.379,0.645s-0.782,1.048-0.782,1.854c0,0.758,0.192,1.322,0.591,1.709 C5.752,23.786,6.311,23.979,7.045,23.979z"></path>
                </svg>
                <span className="ml-2 text-xs sm:text-sm font-bold text-gray-700">AWS</span>
              </div>
              {/* Google */}
              <div className="flex items-center px-1 opacity-70 hover:opacity-100 transition-opacity cursor-pointer">
                <svg className="h-5 w-5" viewBox="0 0 533.5 544.3" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#4285F4" d="M533.5 278.4c0-18.6-1.5-37.4-4.6-55.5H272.1v105h147.3c-6.3 34.1-25.5 62.9-54.6 82.1v68h88.4c51.8-47.7 80.3-118.1 80.3-199.6z"></path>
                </svg>
                <span className="ml-2 text-xs sm:text-sm font-bold text-gray-700">Google</span>
              </div>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-gray-500">for startups</span>
          </div>

          <div className="pt-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg md:text-xl font-bold rounded-full overflow-hidden tracking-wide shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-sm opacity-75"></div>
              <a href="#contact" className="relative z-10 flex items-center">
                Book A Demo
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;