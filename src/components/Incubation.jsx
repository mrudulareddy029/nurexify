import React, { useState } from 'react';
import { motion } from 'framer-motion'; // Added Framer Motion
import { ChevronLeft, ChevronRight, Play, ArrowRight, Zap, TrendingUp } from 'lucide-react';

const Incubation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // The exact checkerboard SVG pattern from your provided HTML
  const indigoPattern = `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%236366f1' fill-opacity='1'%3E%3Cpath d='M20 20h20v20H20V20zm-20 0h20v20H0V20z'/%3E%3C/g%3E%3C/svg%3E")`;

  const slides = [
    // ... (Your slides data remains exactly the same)
    {
      id: 1,
      tag: "SOLUTION #1",
      title: "Student Entrepreneurship Programs",
      subtitle: "Building Tomorrow's Innovators",
      description: "Transform student ideas into viable startups with comprehensive entrepreneurship programs, mentorship, and AI-powered business development tools.",
      features: [
        "Business Model Canvas Workshops",
        "AI-Powered Market Research",
        "Product Development Guidance",
        "Go-to-Market Strategy Planning"
      ],
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 2,
      tag: "SOLUTION #2",
      title: "Incubation Infrastructure",
      subtitle: "World-Class Facilities",
      description: "Setup state-of-the-art incubation centers within your campus, equipped with the latest AI hardware and collaborative workspaces.",
      features: [
        "Dedicated Co-working Spaces",
        "High-Performance AI Compute Units",
        "IoT & Robotics Labs",
        "24/7 Access for Student Founders"
      ],
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 3,
      tag: "SOLUTION #3",
      title: "Mentorship Network",
      subtitle: "Guidance from Industry Leaders",
      description: "Connect student startups with a global network of mentors, investors, and industry experts to accelerate their growth journey.",
      features: [
        "1-on-1 Mentorship Sessions",
        "Investor Pitch Preparation",
        "Industry Networking Events",
        "Legal & Compliance Support"
      ],
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 4,
      tag: "SOLUTION #4",
      title: "Funding & Grants",
      subtitle: "Fueling Growth",
      description: "Access to seed funding, government grants, and VC connections to help student startups scale their innovations.",
      features: [
        "Seed Funding Opportunities",
        "Government Grant Assistance",
        "VC Demo Days",
        "Equity-free Grants"
      ],
      image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      
      {/* --- DRIFTING BACKGROUND PATTERN --- */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <motion.div 
          className="absolute inset-0"
          style={{ 
            backgroundImage: indigoPattern,
            backgroundSize: '40px 40px' 
          }}
          animate={{ 
            // Drifts diagonally infinitely
            backgroundPosition: ["0% 0%", "100% 100%"] 
          }}
          transition={{ 
            duration: 80, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        />
      </div>

      {/* --- FLOATING BLUE ORB (TOP LEFT) --- */}
      <motion.div 
        className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-200/20 to-indigo-200/20 rounded-full blur-3xl pointer-events-none"
        initial={{ x: 1.9858, y: -2.64773, scale: 1.01324 }}
        animate={{ 
          x: [1.98, 25, -15, 1.98], 
          y: [-2.64, 15, -10, -2.64],
          scale: [1.013, 1.1, 0.95, 1.013]
        }}
        transition={{ 
          duration: 12, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- Header Section --- */}
        <div className="space-y-12 mb-16">
          <div className="text-center">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100/80 to-purple-100/80 backdrop-blur-sm rounded-full mb-6 border border-blue-200/30 shadow-lg">
              <div className="w-3 h-3 bg-blue-600 rounded-full mr-3 animate-pulse"></div>
              <span className="text-blue-700 text-sm font-bold tracking-wide">LIVE PRESENTATION</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-6">
              Beyond AI Training:<br/>
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-800 bg-clip-text text-transparent">
                Incubation Support
              </span>
            </h2>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We help colleges build startup incubation cells powered by AI tools
            </p>
          </div>

          {/* --- Video Placeholder --- */}
          <div className="relative max-w-2xl mx-auto">
            <div className="relative bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl p-4 shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="bg-gray-300 rounded-xl p-2">
                <div className="bg-black rounded-lg aspect-video flex items-center justify-center relative overflow-hidden group">
                  <iframe 
                    className="absolute inset-0 w-full h-full rounded-lg" 
                    src="https://www.youtube.com/embed/Ny-qhl4N9dY" 
                    title="Bill Gates on navigating an AI future" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
              <div className="bg-gray-300 rounded-b-lg h-2 mx-2"></div>
            </div>
            
            <div className="absolute -top-2 -right-2 w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg flex items-center justify-center animate-bounce">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-gradient-to-br from-green-500 to-teal-600 rounded-full shadow-lg flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <div className="absolute top-8 left-8 bg-black/70 text-white px-2 py-0.5 rounded-full text-[10px] font-medium backdrop-blur-sm">
              Credits - CNN
            </div>
          </div>
        </div>

        {/* --- Incubation Deck Slider --- */}
        <div className="relative">
          <div className="bg-white backdrop-blur-xl rounded-3xl border border-gray-200 shadow-2xl overflow-hidden">
            
            {/* Window Controls Header */}
            <div className="px-8 py-6 border-b border-gray-200 flex items-center justify-between bg-gray-50">
              <div className="flex items-center space-x-4">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <span className="text-gray-600 text-sm font-medium">AI Linc Incubation Deck</span>
              </div>
              <div className="text-gray-500 text-sm font-mono">0{currentSlide + 1} / 0{slides.length}</div>
            </div>

            {/* Slide Content */}
            <div className="min-h-[600px] p-8 bg-gradient-to-br from-gray-50 to-blue-50/30 transition-all duration-500">
              <div className="grid lg:grid-cols-2 gap-12 items-center h-full">
                
                {/* Left: Text Content */}
                <div className="space-y-8">
                  <div className="animate-fadeIn">
                    <div className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg text-white text-sm font-bold mb-4 shadow-md">
                      {slides[currentSlide].tag}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-3">
                      {slides[currentSlide].title}
                    </h3>
                    <p className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent mb-6">
                      {slides[currentSlide].subtitle}
                    </p>
                    <p className="text-gray-700 text-lg leading-relaxed">
                      {slides[currentSlide].description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-gray-900 font-bold text-lg mb-4">Key Features:</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {slides[currentSlide].features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-700 shadow-sm"></div>
                          <span className="text-gray-700 font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Image */}
                <div className="flex justify-center items-center">
                  <div className="w-full max-w-sm sm:max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden group transform hover:scale-[1.02] transition-transform duration-500">
                    <div className="aspect-[4/3] relative w-full">
                      <img 
                        src={slides[currentSlide].image} 
                        alt={slides[currentSlide].title} 
                        className="w-full h-full object-cover transition-opacity duration-500" 
                      />
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Slider Footer / Controls */}
            <div className="px-8 py-6 border-t border-gray-200 flex items-center justify-between bg-gray-50">
              <button 
                onClick={prevSlide}
                className="flex items-center space-x-2 px-4 py-2 bg-white hover:bg-gray-100 text-gray-700 rounded-lg transition-colors border border-gray-200 shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="text-sm font-medium">Previous</span>
              </button>

              <div className="flex space-x-2">
                {slides.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      currentSlide === idx ? 'bg-blue-600 scale-125' : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>

              <button 
                onClick={nextSlide}
                className="flex items-center space-x-2 px-4 py-2 bg-white hover:bg-gray-100 text-gray-700 rounded-lg transition-colors border border-gray-200 shadow-sm"
              >
                <span className="text-sm font-medium">Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 h-1 bg-gray-100 w-full">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 ease-out"
                style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
              ></div>
            </div>

          </div>

          {/* CTA Button */}
          <div className="text-center mt-16">
            <a href="#contact">
              <button className="px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 inline-flex items-center space-x-3 group">
                <span>Launch Your Incubation Program</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Incubation;