import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const stories = [
  {
    institution: "Osmania University",
    role: "Training & Placement Officer",
    logo: "/images/osmania.jpg",
    quote: "AI Linc gave our students confidence for placements with real AI projects.",
    metric1: "3,000+", metric1Label: "certified",
    metric2: "40%", metric2Label: "placement growth",
    color: "from-blue-500 to-blue-600"
  },
  {
    institution: "Kakatiya University",
    role: "Dean, Academics",
    logo: "/images/kakatiya.jpg",
    quote: "The credit-based AI electives helped us improve both NAAC scores and student skills.",
    metric1: "2,200+", metric1Label: "certified",
    metric2: "0.5", metric2Label: "NAAC uplift",
    color: "from-purple-500 to-purple-600"
  },
  {
    institution: "Career Bridge",
    role: "Director, Career Bridge",
    logo: "/images/careerbridge.png",
    quote: "Through AI Linc, we could deliver industry-ready candidates to our hiring partners.",
    metric1: "1,000+", metric1Label: "upskilled",
    metric2: "70%", metric2Label: "placed",
    color: "from-green-500 to-green-600"
  },
  {
    institution: "(SNIST) Sreenidhi Institute",
    role: "Head, Department of CSE",
    logo: "/images/snist.jpg",
    quote: "Workshop conducted by AI Linc's Founder & CEO - Shubham Lal was really helpful.",
    metric1: "4,500+", metric1Label: "certified",
    metric2: "65%", metric2Label: "intern conversions",
    color: "from-indigo-500 to-indigo-600"
  },
  {
    institution: "VNR VJIET",
    role: "Principal",
    logo: "/images/vnr.jpg",
    quote: "The integration of AI labs into our curriculum has set a new benchmark for excellence.",
    metric1: "1,500+", metric1Label: "Lab Users",
    metric2: "A++", metric2Label: "NAAC Grade",
    color: "from-orange-500 to-red-600"
  },
  {
    institution: "JNTU Hyderabad",
    role: "Placement Coordinator",
    logo: "/images/jntu.jpg",
    quote: "Students are now building Agentic AI solutions that impressed top-tier recruiters.",
    metric1: "5,000+", metric1Label: "Trained",
    metric2: "85%", metric2Label: "Selection Rate",
    color: "from-teal-500 to-emerald-600"
  },
  {
    institution: "Vasavi College",
    role: "HOD, IT",
    logo: "/images/vasavi.jpg",
    quote: "The white-labeled platform made remote learning and AI skill assessment seamless.",
    metric1: "2,800+", metric1Label: "Active Students",
    metric2: "0.4", metric2Label: "CGPA Growth",
    color: "from-cyan-500 to-blue-600"
  }
];

const SuccessCard = ({ story }) => (
  <div className="bg-white rounded-2xl p-5 md:p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-200 flex flex-col group will-change-transform max-w-md mx-auto h-[480px] relative overflow-hidden">
    <div className="flex items-center mb-4">
      <div className="relative w-12 h-12 rounded-xl overflow-hidden mr-3 shadow-sm flex-shrink-0">
        <div className={`absolute inset-0 bg-gradient-to-r ${story.color} opacity-20`}></div>
        <img src={story.logo} alt={story.institution} className="object-cover w-full h-full relative z-10" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">{story.institution}</h3>
        <p className="text-sm text-gray-500 line-clamp-1">{story.role}</p>
      </div>
    </div>

    <div className="mb-6 h-[100px]">
      <blockquote className="text-gray-700 text-base leading-relaxed italic group-hover:text-gray-800 transition-colors line-clamp-4">
        "{story.quote}"
      </blockquote>
    </div>

    <div className="flex-grow flex items-center justify-center gap-6 md:gap-8 relative">
      {[ { val: story.metric1, lab: story.metric1Label, grad: "from-emerald-500 to-green-600" },
         { val: story.metric2, lab: story.metric2Label, grad: "from-blue-500 to-indigo-600" }
      ].map((m, i) => (
        <div key={i} className="relative">
          <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${m.grad} opacity-20 blur-xl`}></div>
          <div className={`relative w-28 h-28 md:w-32 md:h-32 rounded-full bg-gradient-to-br ${m.grad} shadow-2xl flex flex-col items-center justify-center text-white overflow-hidden`}>
            <div className="absolute top-2 left-2 w-6 h-6 bg-white opacity-20 rounded-full blur-sm"></div>
            <div className="text-xl md:text-2xl font-bold mb-1">{m.val}</div>
            <div className="text-[10px] md:text-xs font-medium text-center opacity-90 px-2 uppercase tracking-tighter">{m.lab}</div>
            <div className="absolute inset-0 rounded-full border-2 border-white opacity-30 scale-[1.01]"></div>
          </div>
        </div>
      ))}
      <div className="absolute top-[75%] left-1/2 -translate-x-1/2 w-[60px] h-[2px] bg-gradient-to-r from-emerald-500/30 to-blue-500/30"></div>
    </div>
  </div>
);

const SuccessStories = () => {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Screen-size dependent logic
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const cardsToShow = isMobile ? 1 : 2;
  const totalPages = Math.ceil(stories.length / cardsToShow);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % totalPages);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, totalPages]);

  const visibleStories = stories.slice(index * cardsToShow, index * cardsToShow + cardsToShow);

  return (
    <section id="success-stories" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 tracking-tight">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Success Stories</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">Real transformations from our education partners across India</p>
        </div>

        <div 
          className="relative max-w-5xl mx-auto mb-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="px-4 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[500px]">
              <AnimatePresence mode="wait">
                {visibleStories.map((story) => (
                  <motion.div
                    key={story.institution}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <SuccessCard story={story} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <button onClick={() => setIndex((index - 1 + totalPages) % totalPages)} className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-8 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-400 hover:text-blue-600 transition-all border border-gray-100">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button onClick={() => setIndex((index + 1) % totalPages)} className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-8 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-400 hover:text-blue-600 transition-all border border-gray-100">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="flex justify-center space-x-2 mb-16">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === i ? 'bg-blue-600 scale-125' : 'bg-gray-300 hover:bg-gray-400'}`}
            />
          ))}
        </div>

        {/* --- BOTTOM TOTAL IMPACT BANNER --- */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12 border border-blue-100/50 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Total Impact Across All Partners</h3>
          <p className="text-gray-600 mb-12">Combined results from AI Linc implementations</p>

          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {[ 
              { val: "17,000+", lab: "Students Certified", grad: "from-emerald-500 to-green-600" },
              { val: "59%", lab: "Avg. Placement Growth", grad: "from-blue-500 to-indigo-600" },
              { val: "0.5", lab: "Avg. NAAC Uplift", grad: "from-purple-500 to-pink-600" }
            ].map((impact, i) => (
              <div key={i} className="relative group">
                <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${impact.grad} opacity-20 blur-xl group-hover:opacity-40 transition-opacity`}></div>
                <div className={`relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br ${impact.grad} shadow-2xl flex flex-col items-center justify-center text-white overflow-hidden border-4 border-white/20`}>
                  <div className="absolute top-2 left-2 w-8 h-8 bg-white opacity-20 rounded-full blur-md"></div>
                  <div className="text-xl md:text-2xl font-bold mb-1">{impact.val}</div>
                  <div className="text-[10px] md:text-sm font-medium opacity-90 px-2">{impact.lab}</div>
                  <div className="absolute inset-0 rounded-full border-2 border-white opacity-30 scale-[1.09]"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default SuccessStories;