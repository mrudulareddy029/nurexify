import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const categories = [
    "All", "Events", "Guest Lectures", "Industry Visits", 
    "AI Masterclass", "Sessions at Microsoft", "Global Conferences", 
    "Faculty Training Program", "College Seminars"
  ];

  // Logic to map specific images to categories based on ailinc.com
  const galleryData = {
    "All": {
      1: ["22", "15", "20", "6", "23"],
      2: ["1", "12", "18", "9", "5"],
      3: ["10", "11", "13", "14", "16"],
      4: ["17", "19", "21", "24", "2"],
      5: ["3", "4", "7", "8", "25"],
      6: ["26", "27", "28", "29", "30"]
    },
    "Events": ["1", "15", "20"],
    "Guest Lectures": ["22", "18", "9"],
    "Industry Visits": ["23", "20", "15"],
    "AI Masterclass": ["12", "1"],
    "Sessions at Microsoft": ["23", "22"],
    "Global Conferences": ["22", "18", "6", "5"],
    "Faculty Training Program": ["6"],
    "College Seminars": ["1", "22", "20", "15", "6"]
  };

  const currentImages = activeCategory === "All" 
    ? (galleryData["All"][currentPage] || []) 
    : galleryData[activeCategory];

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden" id="gallery">
      
      {/* --- BACKGROUND WAVE --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <svg 
          className="absolute bottom-0 left-0 w-full h-[300px] md:h-[400px]" 
          viewBox="0 0 1440 320" 
          preserveAspectRatio="none"
        >
          <path 
            fill="#6235f7" 
            d="M0,129.97158L80,144.65925C160,159.32227,320,188.73458,480,184.72842C640,180.38388,800,143.55927,960,128.28203C1120,113.53085,1280,120.32704,1360,124.33887L1440,128L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
          ></path>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header --- */}
       <div className="text-center mb-12">
          {/* THE CORRECT GRADIENT HEADING FROM YOUR OUTER HTML */}
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-800 bg-clip-text text-transparent">
            Gallery
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto font-light">
            Capturing moments of transformation, learning, and success across our partner institutions.
          </p>
        </div>

        {/* --- Filter Buttons --- */}
        <div className="mb-14 relative z-20">
          <div className="flex justify-center flex-wrap gap-3 md:gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setCurrentPage(1);
                }}
                className={`px-7 py-3 rounded-full font-bold text-sm transition-all duration-300 border shadow-sm ${
                  activeCategory === cat
                    ? "bg-[#6235f7] text-white border-transparent scale-105 shadow-xl"
                    : "bg-white text-gray-600 border-gray-100 hover:border-[#6235f7]/40 hover:bg-gray-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* --- PAGINATION (FIXED VISIBILITY) --- */}
        {activeCategory === "All" && (
          <div className="relative z-30 flex items-center justify-between mb-12 max-w-[200px] mx-auto">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all active:scale-90 border border-gray-100 disabled:opacity-50"
            >
              <ChevronLeft size={20} className="text-gray-800" />
            </button>
            
            <span className="bg-white px-5 py-1.5 rounded-full shadow-md text-sm font-bold text-gray-700 border border-gray-100">
              {currentPage}/6
            </span>
            
            <button 
              onClick={() => setCurrentPage(p => Math.min(6, p + 1))}
              disabled={currentPage === 6}
              className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all active:scale-90 border border-gray-100 disabled:opacity-50"
            >
              <ChevronRight size={20} className="text-gray-800" />
            </button>
          </div>
        )}

        {/* --- IMAGE GRID (FIXED WHITE SPACE) --- */}
        <div className="relative z-20 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          <AnimatePresence mode='wait'>
            {currentImages.map((imgId, idx) => (
              <motion.div 
                key={`${activeCategory}-${imgId}-${idx}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative rounded-[2rem] overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500 will-change-transform bg-gray-100 h-64 md:h-72"
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#6235f7]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                
                {/* Image Container with h-full and object-cover to eliminate white space */}
                <div className="w-full h-full relative overflow-hidden">
                  <img 
                    alt="AI Linc Gallery"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={`https://ailinc.com/_next/image?url=%2Fgallery%2F${imgId}.png&w=1080&q=75`} 
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default Gallery;