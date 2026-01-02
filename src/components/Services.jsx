import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Smartphone, GraduationCap, LayoutGrid } from 'lucide-react';

// --- DATA STRUCTURE ---
const servicesData = [
  {
    id: 'WA',
    label: 'White-Labeled AI App',
    heading: 'White-Labeled AI App',
    description: 'Provide students with a fully branded AI learning platform. Your logo, your colors, your identity.',
    features: [
      { id: 'A', title: 'Trusted by 1,000+ Colleges', desc: '1 million students empowered.' },
      { id: 'B', title: 'Zero Setup Cost', desc: 'Fully ready in less than 7 days.' },
      { id: 'C', title: '100% Custom Branding', desc: "Your institution's name, logo, and colors." },
      { id: 'D', title: 'Data Privacy & Security', desc: 'ISO-grade encryption ensured.' },
      { id: 'E', title: 'Scalable Platform', desc: 'Support 10–100,000+ students.' }
    ]
  },
  {
    id: 'AI',
    label: 'AI Skill Development',
    heading: 'AI Skill Development',
    description: '',
    features: [
      { id: 'A', title: '200+ Hours Free Courses', desc: 'Foundational AI courses available.' },
      { id: 'B', title: 'Premium Certifications', desc: 'From Microsoft, AWS & Google.', active: true },
      { id: 'C', title: 'University Integration', desc: 'Credit-based electives for curriculum.' },
      { id: 'D', title: 'NAAC Score Improvement', desc: 'Up to 0.6 uplift in partner universities.' },
      { id: 'E', title: 'Faculty Training', desc: 'Exclusive workshops & CPD points.' }
    ]
  },
  {
    id: 'OR',
    label: 'Our Role',
    heading: 'Our Role',
    description: 'We act as the strategic bridge to ensure AI adoption is simple, effective, and result-oriented.',
    features: [
      { id: 'A', title: 'Bridge Technology Gap', desc: 'Closing the distance between business needs and AI technology.' },
      { id: 'B', title: 'Seamless AI Integration', desc: 'Helping organizations adopt AI seamlessly into workflows.' },
      { id: 'C', title: 'Simple & Effective', desc: 'Making AI adoption fast, intuitive, and effective.' },
      { id: 'D', title: 'Complete Support', desc: 'Providing the right tools, guidance, and continuous support.' },
    ]
  }
];

const ServiceStep = ({ letter, title, desc, index, isActiveStep }) => (
  <motion.div 
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1, ease: [0.16, 1, 0.3, 1], duration: 0.6 }}
    viewport={{ once: true }}
    className="relative flex gap-3 md:gap-4 p-3 md:p-4 rounded-lg transition-all duration-300 cursor-pointer bg-gradient-to-r from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100 border border-transparent hover:border-blue-200"
  >
    <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold flex-shrink-0 shadow-md">
      <span className="text-xs sm:text-sm md:text-base">{letter}</span>
    </div>
    <div className="flex-1 min-w-0">
      <h4 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 leading-tight mb-1">{title}</h4>
      <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">{desc}</p>
    </div>
    {isActiveStep && (
      <div className="absolute top-2 right-2">
        <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center opacity-30 animate-bounce">
          <span className="text-white text-xs">👆</span>
        </div>
      </div>
    )}
  </motion.div>
);

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % servicesData.length);
    }, 5000); 
    return () => clearInterval(interval);
  }, [isPaused]);

  const activeContent = servicesData[activeIndex];

  // Logic to render different visuals based on step
  const renderVisual = (index) => {
    switch (index) {
      case 0: // White Label App
        return (
          <motion.div initial={{ rotate: 10, y: 20 }} animate={{ rotate: 5, y: 0 }} className="relative w-44 h-72 bg-black rounded-[2rem] p-2 shadow-2xl border-4 border-gray-800">
            <div className="w-full h-full bg-white rounded-[1.5rem] overflow-hidden">
               <div className="h-6 bg-blue-600 w-full" />
               <div className="p-3 space-y-2">
                  <div className="h-8 bg-blue-50 rounded-md border border-blue-100 flex items-center px-2"><Smartphone size={12} className="text-blue-500 mr-2"/> <div className="h-1.5 w-12 bg-blue-200 rounded"/></div>
                  <div className="h-20 bg-gray-50 rounded-md" />
                  <div className="h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-md" />
               </div>
            </div>
          </motion.div>
        );
      case 1: // Skill Dev
        return (
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="relative w-64 h-40 bg-white rounded-t-lg shadow-2xl overflow-hidden border border-gray-100">
            <div className="h-6 bg-gray-100 flex items-center px-2 space-x-1">
              <div className="w-1.5 h-1.5 bg-red-400 rounded-full" /><div className="w-1.5 h-1.5 bg-yellow-400 rounded-full" /><div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
            </div>
            <div className="p-3 space-y-2">
              <div className="h-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded opacity-80" />
              <div className="grid grid-cols-3 gap-1">
                <div className="h-10 bg-blue-50 rounded flex items-center justify-center"><GraduationCap size={16} className="text-blue-500" /></div>
                <div className="h-10 bg-purple-50 rounded" /><div className="h-10 bg-green-50 rounded" />
              </div>
            </div>
          </motion.div>
        );
      case 2: // Our Role
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-4">
            <div className="w-20 h-20 bg-white rounded-xl shadow-lg border border-gray-100 flex items-center justify-center"><LayoutGrid className="text-blue-600" /></div>
            <motion.div animate={{ width: [20, 50, 20] }} transition={{ repeat: Infinity, duration: 2 }} className="h-1 bg-blue-400 rounded-full" />
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-lg flex items-center justify-center text-white font-bold">AI</div>
          </motion.div>
        );
      default: return null;
    }
  };

  return (
    <section 
      id="services" 
      className="py-12 md:py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-8 md:mb-14 text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900"
        >
          What We Do <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent italic">at AI Linc</span>
        </motion.h2>

        {/* --- DYNAMIC STEPPER --- */}
        <div className="mb-8 md:mb-12 flex justify-center overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex items-center space-x-2 sm:space-x-4 min-w-max px-4">
            {servicesData.map((step, idx) => {
              const isActive = activeIndex === idx;
              const isCompleted = activeIndex > idx;

              return (
                <div key={idx} className="flex items-center cursor-pointer" onClick={() => setActiveIndex(idx)}>
                  <div className="flex items-center">
                    <button className={`
                      relative w-9 h-9 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full border-2 flex items-center justify-center font-semibold transition-all duration-500
                      ${isActive 
                        ? 'border-blue-600 bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-100' 
                        : isCompleted ? 'border-green-500 bg-green-500 text-white' : 'border-gray-300 bg-white text-gray-500'}
                    `}>
                      {isCompleted ? (
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <span className="text-xs sm:text-base md:text-lg">{step.id}</span>
                      )}
                      
                      {/* --- THE EXACT RADAR PING PULSE FROM INSPECT CODE --- */}
                      {isActive && (
                        <motion.div 
                          initial={{ opacity: 0.3, x: -24.13, scale: 1.17 }}
                          animate={{ 
                            x: [-24.13, 0, -24.13], 
                            scale: [1.17, 1.4, 1.17],
                            opacity: [0.3, 0.1, 0.3]
                          }}
                          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute inset-0 rounded-full border-4 border-blue-300 pointer-events-none"
                        />
                      )}
                    </button>
                    
                    <div className="ml-3 mr-6 hidden md:block">
                      <div className={`text-sm font-medium transition-colors duration-300 ${isActive ? 'bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent' : isCompleted ? 'text-green-600' : 'text-gray-500'}`}>
                        {step.label}
                      </div>
                    </div>

                    {idx !== servicesData.length - 1 && (
                      <div className={`h-0.5 w-6 sm:w-7 md:w-16 transition-all duration-500 ${isCompleted ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* --- PROGRESS BAR --- */}
        <div className="mb-8 md:mb-12 mx-auto max-w-2xl px-4 text-center">
          <div className="w-full bg-gray-200 rounded-full h-2 md:h-3">
            <motion.div 
              className="bg-gradient-to-r from-blue-600 to-purple-600 h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((activeIndex + 1) / 3) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <p className="mt-2 text-xs md:text-sm text-gray-600">Step {activeIndex + 1} of 3</p>
        </div>

        {/* --- CONTENT AREA --- */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col lg:flex-row items-center gap-8 md:gap-16"
          >
            <div className="flex-1 w-full space-y-4 md:space-y-6">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 md:mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-center lg:text-left">
                {activeContent.heading}
              </h3>
              
              <div className="space-y-4">
                {activeContent.features.map((feature, i) => (
                  <ServiceStep 
                    key={feature.id} 
                    letter={feature.id} 
                    title={feature.title} 
                    desc={feature.desc} 
                    index={i}
                    isActiveStep={feature.active}
                  />
                ))}
              </div>

              <div className="pt-4 text-center lg:text-left">
                <a href="#contact" className="inline-block w-full sm:w-auto rounded-md bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold text-white hover:shadow-lg transition-all duration-300">
                  Connect with us now
                </a>
              </div>
            </div>

            {/* Visual Mockup Container - NOW DYNAMIC */}
            <div className="w-full max-w-sm md:max-w-md lg:w-1/2 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl p-8 shadow-lg flex items-center justify-center min-h-[400px]">
              <div className="relative w-full flex justify-center">
                {renderVisual(activeIndex)}

                {/* Constant Floating Indicator */}
                <motion.div 
                  animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg shadow-lg flex items-center justify-center"
                >
                  <CheckCircle2 className="text-white w-6 h-6" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* --- BOTTOM QUOTE BANNER (EXACT REPLICATION) --- */}
<div className="mx-auto mt-12 md:mt-20 max-w-4xl text-center px-4">
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="relative bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 shadow-lg border border-blue-100 overflow-hidden"
  >
    {/* Background Decorative Parallax */}
    <div className="absolute inset-0 pointer-events-none">
      <motion.div 
        animate={{ rotate: 360 }} 
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }} 
        className="absolute -top-4 -right-4 w-16 h-16 bg-blue-400 opacity-10 rounded-lg" 
      />
      <motion.div 
        animate={{ y: [0, 15, 0] }} 
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} 
        className="absolute bottom-4 left-4 w-12 h-12 bg-purple-400 opacity-10 rounded-full" 
      />
    </div>

    {/* Text Content */}
    <p className="text-sm md:text-xl text-gray-700 relative z-10 leading-relaxed font-medium">
      <motion.span 
        animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }} 
        transition={{ duration: 3, repeat: Infinity }} 
        className="inline-block mr-2 text-2xl"
      >
        💡
      </motion.span>
      <span className="bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
        AI Linc is the only platform that combines AI-powered apps, skill development, and institutional transformation under one white-labeled solution — built for higher education.
      </span>
    </p>

    {/* --- THE FLOATING ICONS (EXACT LOGIC) --- */}
    <div className="relative mt-6 flex justify-center items-center">
      {/* Icon 1: Blue Academy Cap */}
      <motion.div 
        animate={{ y: [-0.48, 8, -0.48], rotate: [-0.51, 4, -0.51] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="inline-block mx-2 w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg shadow-lg flex items-center justify-center"
      >
        <svg className="w-full h-full p-1.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14v7a2 2 0 01-2 2H5a2 2 0 01-2-2v-7m18 0v7a2 2 0 01-2 2h-5a2 2 0 01-2-2v-7" />
        </svg>
      </motion.div>

      {/* Icon 2: Purple Hand Gesture */}
      <motion.div 
        animate={{ y: [2.93, -10, 2.93], rotate: [-2.12, 3, -2.12] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        className="inline-block mx-2 w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg shadow-lg flex items-center justify-center"
      >
        <svg className="w-full h-full p-1.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3M7 16.5C7 12.91 9.91 10 13.5 10s6.5 2.91 6.5 6.5" />
        </svg>
      </motion.div>

      {/* Icon 3: Green Isometry Box */}
      <motion.div 
        animate={{ y: [-7.00, 10, -7.00], rotate: [6.41, -4, 6.41] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="inline-block mx-2 w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg shadow-lg flex items-center justify-center"
      >
        <svg className="w-full h-full p-1.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      </motion.div>
    </div>
  </motion.div>
</div>
      </div>
    </section>
  );
};

export default Services;