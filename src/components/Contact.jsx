import React from 'react';
import { motion } from 'framer-motion';

const FranchiseOpportunities = () => {
  // --- The exact Orange SVG Pattern from your inspected code ---
  const orangeSvgPattern = `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='1'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`;

  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 via-orange-50/20 to-amber-50/30 relative overflow-hidden">
      
      {/* --- THE EXACT ANIMATED SVG BACKGROUND PATTERN --- */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <motion.div 
          className="absolute inset-0"
          style={{ 
            backgroundImage: orangeSvgPattern,
            backgroundSize: '80px 80px' 
          }}
          animate={{ 
            // Drifts diagonally to create that high-end organic feel
            backgroundPosition: ["0% 0%", "100% 100%"] 
          }}
          transition={{ 
            duration: 100, // Slow movement
            repeat: Infinity, 
            ease: "linear" 
          }}
        />
      </div>

      {/* --- FLOATING ORANGE ORB (TOP LEFT) --- */}
      <motion.div 
        className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-orange-400/10 to-amber-400/10 rounded-full blur-2xl pointer-events-none"
        initial={{ x: 5.73, y: -7.65, scale: 1.038 }}
        animate={{ 
          x: [5.73, 25, -10, 5.73], 
          y: [-7.65, 10, -20, -7.65],
          scale: [1.038, 1.15, 0.95, 1.038]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* --- FLOATING YELLOW ORB (BOTTOM RIGHT) --- */}
      <motion.div 
        className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-amber-400/10 to-yellow-400/10 rounded-full blur-2xl pointer-events-none"
        initial={{ x: -7.62, y: 9.53, scale: 1.161 }}
        animate={{ 
          x: [-7.62, -40, 10, -7.62], 
          y: [9.53, 50, -20, -7.62],
          scale: [1.16, 1.25, 1.05, 1.16]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-7xl mx-auto px-6 space-y-16 relative z-10">
        
        {/* --- Header Section --- */}
        <div className="text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-100/80 to-amber-100/80 backdrop-blur-sm rounded-full mb-6 border border-orange-200/30 shadow-lg"
          >
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="w-6 h-6 bg-gradient-to-r from-orange-600 to-amber-600 rounded-full mr-3 flex items-center justify-center shadow-md"
            >
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </motion.div>
            <span className="text-sm font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent tracking-wide">
              Franchise Opportunities
            </span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-6">
            <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent">Franchise Operations</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Expand your business with AI Linc's proven franchise model. Join our network and bring world-class AI education to your region.
          </p>
        </div>

        {/* --- Cards Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Card 1: Guntuka Sekhar Reddy */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="group relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 p-8 overflow-hidden cursor-pointer h-full flex flex-col transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-orange-600 to-red-600 opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
            
            <div className="relative z-10 flex flex-col h-full text-center">
              <div className="mb-6 flex justify-center">
                <div className="p-2 bg-gradient-to-br from-gray-50 to-gray-100 rounded-full shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-orange-200">
                    <img 
                      alt="Guntuka Sekhar Reddy" 
                      className="object-cover w-full h-full" 
                      src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80" 
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Franchise Operations</h3>
                <p className="text-sm font-semibold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">Guntuka Sekhar Reddy</p>
                <p className="text-xs text-gray-500 mb-4 uppercase tracking-widest">Authorized Partner</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Expand your business with AI Linc's proven franchise model. Join our network and bring world-class AI education to your region with comprehensive support and training.
                </p>
              </div>
              
              <div className="mb-6 p-4 bg-white/50 rounded-xl border border-orange-100 backdrop-blur-sm">
                <p className="text-xs text-gray-500 mb-2 font-semibold">Contact Information</p>
                <a href="tel:+918977936209" className="flex items-center justify-center text-sm font-bold text-gray-700 hover:text-orange-600 transition-colors">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                  +91 89779 36209
                </a>
              </div>
              
              <button className="w-full px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl font-bold text-sm shadow-lg hover:shadow-orange-200 transition-all duration-300 group relative overflow-hidden">
                <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                <span className="relative flex items-center justify-center">
                  Contact Operations <IconsArrowRight />
                </span>
              </button>
            </div>
          </motion.div>

          {/* Card 2: Glocal */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="group relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 p-8 overflow-hidden cursor-pointer h-full flex flex-col transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-600 to-yellow-600 opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
            
            <div className="relative z-10 flex flex-col h-full text-center">
              <div className="mb-6 flex justify-center">
                <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                  <svg className="w-16 h-16 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
              </div>
              
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Authorized Partner - Glocal</h3>
                <p className="text-sm font-semibold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent mb-2">Business Development</p>
                <p className="text-xs text-gray-500 mb-4 uppercase tracking-widest">Authorized Partner</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Glocal is our authorized partner for franchise operations and strategic collaborations. Partner with Glocal to explore growth opportunities and scale with AI Linc.
                </p>
              </div>
              
              <div className="mb-6 p-4 bg-white/50 rounded-xl border border-amber-100 backdrop-blur-sm">
                <p className="text-xs text-gray-500 mb-2 font-semibold">Contact Information</p>
                <a href="tel:+918977936209" className="flex items-center justify-center text-sm font-bold text-gray-700 hover:text-amber-600 transition-colors">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                  +91 89779 36209
                </a>
              </div>
              
              <button className="w-full px-6 py-3 bg-gradient-to-r from-amber-600 to-yellow-600 text-white rounded-xl font-bold text-sm shadow-lg hover:shadow-amber-200 transition-all duration-300 group relative overflow-hidden">
                <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                <span className="relative flex items-center justify-center">
                  Contact Glocal <IconsArrowRight />
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Helper Icon for button
const IconsArrowRight = () => (
  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
  </svg>
);

export default FranchiseOpportunities;