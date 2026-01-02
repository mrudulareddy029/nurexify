import React, { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';

// --- Helper Component for Counting Animation ---
const Counter = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const increment = end / (duration / 16); 
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          if (end % 1 !== 0) {
              setCount(parseFloat(start.toFixed(1)));
          } else {
              setCount(Math.ceil(start));
          }
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [inView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

// --- Reusable Stat Card Component ---
const StatCard = ({ value, suffix, label, subLabel }) => (
  <div className="relative text-center p-4 md:p-6 bg-white/70 backdrop-blur-sm rounded-2xl border border-white/30 shadow-lg hover:shadow-xl hover:border-blue-200 transition-all duration-300 min-h-[180px] flex flex-col justify-center cursor-pointer select-none group" tabIndex={0}>
    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
        <svg className="w-3 h-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
        </svg>
      </div>
    </div>
    <div className="mb-4 flex-shrink-0">
      <span className="text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent leading-tight">
        <Counter end={value} suffix={suffix} />
      </span>
    </div>
    <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2 tracking-wide group-hover:text-blue-700 transition-colors duration-300">
      {label}
    </h3>
    <p className="text-xs md:text-sm text-gray-600 font-light group-hover:text-gray-700 transition-colors duration-300">
      {subLabel}
    </p>
  </div>
);

const Impact = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500 rounded-full blur-xl scale-125"></div>
        <div className="absolute top-32 right-20 w-32 h-32 bg-purple-500 rounded-full blur-xl scale-110"></div>
        <div className="absolute bottom-20 left-1/3 w-24 h-24 bg-indigo-500 rounded-full blur-xl scale-110"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 tracking-tight">
            Our Impact in <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Numbers</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light mb-4">
            Transforming education through AI-powered solutions and measurable results
          </p>
          {/* Restored Instruction Tag */}
          <p className="text-sm text-blue-600 font-medium flex items-center justify-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"></path>
            </svg>
            Click on any card to explore details
          </p>
        </div>

        {/* Stats Grid */}
        <div className="flex flex-wrap justify-center items-stretch gap-4 md:gap-6 lg:gap-8 mb-16">
          <StatCard value={1000} suffix="+" label="Organizations" subLabel="Trusted by leading institutions" />
          <StatCard value={1.0} suffix="M+" label="Students" subLabel="Empowered with AI skills" />
          <StatCard value={1000} suffix="+" label="Faculty Trained" subLabel="Upskilled educators" />
          <StatCard value={90} suffix="%" label="Student Engagement" subLabel="Active learning rates" />
        </div>

        {/* --- Industry Certifications (Bottom Bar) --- */}
        <div className="text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 md:gap-4 px-6 py-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300">
            <span className="text-lg md:text-xl font-semibold text-gray-800 tracking-wide mr-2">
              Get industry certifications from
            </span>
            
            {/* Microsoft */}
            <div className="group flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg hover:bg-white hover:shadow-sm border border-transparent hover:border-blue-100 transition-all duration-200 cursor-pointer" tabIndex={0}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="h-6 w-6">
                <path fill="#F25022" d="M2 2h20v20H2z"></path>
                <path fill="#7FBA00" d="M26 2h20v20H26z"></path>
                <path fill="#00A4EF" d="M2 26h20v20H2z"></path>
                <path fill="#FFB900" d="M26 26h20v20H26z"></path>
              </svg>
              <span className="text-base font-semibold text-gray-800 group-hover:text-blue-700 transition-colors">Microsoft</span>
            </div>

            {/* AWS */}
            <div className="group flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg hover:bg-white hover:shadow-sm border border-transparent hover:border-orange-100 transition-all duration-200 cursor-pointer" tabIndex={0}>
              <svg className="h-6 w-6" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path fill="#232F3E" d="M25.4,11.2c-4.4,0-8.6,1.4-11.9,4c-0.4,0.3-0.4,0.8-0.1,1.1l1.8,2c0.3,0.3,0.7,0.4,1.1,0.1 c2.4-1.8,5.4-2.8,8.5-2.8c5.4,0,9.1,2.9,9.1,7.5v0.9c-2.3-1.4-5.2-2.1-8.2-2.1c-6.1,0-10.7,3.3-10.7,8.6c0,5,3.9,8.2,9.3,8.2 c4.1,0,7.2-1.8,8.9-4.3c0.8,2.2,2.8,3.8,5.5,3.8c1.8,0,3.3-0.7,4.4-1.8c0.3-0.3,0.3-0.8,0-1.2l-1.9-2.1c-0.3-0.3-0.7-0.3-1,0 c-0.5,0.5-1.1,0.8-1.7,0.8c-1.2,0-2-0.9-2-2.4V21.4C36.8,15.1,31.9,11.2,25.4,11.2z M25.8,33.5c-3,0-4.9-1.5-4.9-3.8 c0-2.3,2.2-3.7,5.5-3.7c2.3,0,4.6,0.7,6.4,1.8C32.4,31.5,29.7,33.5,25.8,33.5z"></path>
                <path fill="#FF9900" d="M10.1,38.1c6.4,4.5,14.5,6.9,22.4,6.9c9.3,0,18.1-3.2,25-8.8c0.7-0.6,0.3-1.6-0.6-1.3c-6.5,2.1-13.8,3.2-21.1,3.2 c-7.7,0-15.4-1.3-22.3-3.8C12.4,33.8,11.6,34.8,12.3,35.5L10.1,38.1z"></path>
              </svg>
              <span className="text-base font-semibold text-gray-800 group-hover:text-orange-600 transition-colors">AWS</span>
            </div>

            {/* Google */}
            <div className="group flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg hover:bg-white hover:shadow-sm border border-transparent hover:border-green-100 transition-all duration-200 cursor-pointer" tabIndex={0}>
              <svg className="h-6 w-6" viewBox="0 0 533.5 544.3" xmlns="http://www.w3.org/2000/svg">
                <path fill="#4285F4" d="M533.5 278.4c0-18.6-1.5-37.4-4.6-55.5H272.1v105h147.3c-6.3 34.1-25.5 62.9-54.6 82.1v68h88.4c51.8-47.7 80.3-118.1 80.3-199.6z"></path>
                <path fill="#34A853" d="M272.1 544.3c73.6 0 135.5-24.4 180.6-66.5l-88.4-68c-24.6 16.5-56.3 26-92.2 26-70.9 0-131-47.9-152.4-112.1H30v70.6c45.6 90.5 140.4 149.9 242.1 149.9z"></path>
                <path fill="#FBBC05" d="M119.7 323.7c-10.5-31.5-10.5-65.4 0-96.9V156.2H30c-42.5 84.9-42.5 185.3 0 270.2l89.7-68.7z"></path>
                <path fill="#EA4335" d="M272.1 107.7c39.9-.6 78.3 13.9 107.5 40.8l80.5-80.5C411.8 24.5 343.3-1.6 272.1 0 170.4 0 75.6 59.4 30 149.9l89.7 70.6c21.4-64.2 81.5-112.1 152.4-112.8z"></path>
              </svg>
              <span className="text-base font-semibold text-gray-800 group-hover:text-green-600 transition-colors">Google Cloud</span>
            </div>
          </div>

          {/* Bottom Badge */}
          {/* --- DRIVING DIGITAL TRANSFORMATION BADGE --- */}
        <div className="mt-16 text-center">
  <div className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full border border-blue-200/30 relative overflow-hidden group">
    
    {/* Global Shimmer Sweep */}
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer pointer-events-none"></div>

    <div className="relative mr-3 w-8 h-8 flex items-center justify-center">
      
      {/* 1. Background Blue Glow Circle */}
      <div className="absolute inset-0 w-8 h-8 bg-blue-400 rounded-full blur-md opacity-30 scale-[1.3] animate-pulse"></div>

      {/* 2. Layered Stroke SVGs (The Drawing Lightning Aura) */}
      {[0, 60, 120].map((hue, i) => (
        <svg 
          key={i}
          className="absolute w-6 h-6 stroke-white stroke-2 drop-shadow-lg animate-stroke-draw" 
          fill="none" 
          viewBox="0 0 24 24" 
          style={{ 
            filter: `hue-rotate(${hue}deg) brightness(1.5) drop-shadow(rgba(59, 130, 246, 0.8) 0px 0px 4px)`,
            animationDelay: `${i * 0.8}s`
          }}
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            d="M13 10V3L4 14h7v7l9-11h-7z" 
            strokeDasharray="1 1"
          />
        </svg>
      ))}

      {/* 3. Main Static Bolt Icon */}
      <svg className="w-6 h-6 text-blue-600 relative z-10 scale-[1.01]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
      </svg>

      {/* 4. Yellow Orbital Particles (Rotating Dots) */}
      <div className="absolute inset-0 z-0">
        {[0, 72, 144, 216, 288].map((degree, i) => (
          <div 
            key={i}
            className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-orbit"
            style={{ 
              left: '45%', 
              top: '45%', 
              animationDelay: `${i * 0.4}s`,
              opacity: 0.8
            }}
          />
        ))}
      </div>

      {/* 5. White Glowing Vertical Lines (Flickering) */}
      <div className="absolute bg-white opacity-0 animate-float-y" style={{ width: '1px', height: '12px', left: '40%', top: '47%' }}></div>
      <div className="absolute bg-white opacity-0 animate-float-y" style={{ width: '1px', height: '10px', left: '50%', top: '44%', animationDelay: '0.5s' }}></div>
      <div className="absolute bg-white opacity-0 animate-float-y" style={{ width: '1px', height: '13px', left: '60%', top: '53%', animationDelay: '1s' }}></div>

      {/* 6. White Overlay Circle */}
      <div className="absolute inset-0 bg-white rounded-full mix-blend-screen opacity-10"></div>
    </div>

    <span className="text-lg font-medium text-gray-800 tracking-wide relative z-10">
      Driving Digital Transformation in Education
    </span>
  </div>
</div>
        </div>
      </div>
    </section>
  );
};

export default Impact;