import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Clock, Play, Eye, CheckCircle, Zap, Video } from 'lucide-react';

const NewsCard = ({ tag, tagColor, source, title, desc, img, readTime }) => (
  <div className="snap-center flex-shrink-0 w-[320px] md:w-[360px] bg-white border border-gray-200 rounded-2xl overflow-hidden shadow transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
    <div className="relative">
      {/* Background Image Placeholder / Image */}
      <div className="w-full h-48 bg-gray-200 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${tagColor} opacity-20 group-hover:scale-110 transition-transform duration-700`}></div>
        {/* If you have actual images, use: <img src={img} className="w-full h-48 object-cover" /> */}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      
      {/* Category Tag */}
      <div className="absolute top-4 left-4">
        <span className={`px-3 py-1 text-xs font-medium rounded-full text-white ${tagColor}`}>
          {tag}
        </span>
      </div>
      
      {/* Source Tag */}
      <div className="absolute top-4 right-4">
        <span className="px-3 py-1 text-xs font-medium text-white bg-black/60 rounded-full backdrop-blur-sm">
          {source}
        </span>
      </div>
    </div>

    <div className="p-5 flex flex-col h-[240px]">
      <h3 className="text-lg font-semibold text-gray-900 leading-snug line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
        {title}
      </h3>
      <p className="text-sm text-gray-600 line-clamp-3 mb-4 flex-1">
        {desc}
      </p>
      
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
        <span className="text-xs text-gray-500 flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" /> {readTime} min read
        </span>
        <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all hover:scale-95 hover:shadow-lg group-hover:shadow-blue-200">
          Read More
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
);

const News = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-blue-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- SECTION 1: MAKING HEADLINES --- */}
        <div className="space-y-16">
          <div className="text-center">
            {/* Latest Updates Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mb-4">
              <motion.span 
    className="text-blue-600 mr-2 text-lg inline-block"
    initial={{ rotate: -1.97269 }}
    animate={{ 
      rotate: [-1.97269, 5, -1.97269], // Sways from your inspected value to 5 deg
      y: [0, -4, 0]                   // Bobs up and down
    }}
    transition={{ 
      duration: 4, 
      repeat: Infinity, 
      ease: "easeInOut" 
    }}
  >
    📰
  </motion.span>
             <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
    Latest Updates
  </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 tracking-tight">
              Making <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent inline">Headlines</span>
            </h2>
          </div>

          <div className="space-y-12">
            {/* Slider Controls */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 px-4">
              <h2 className="text-3xl font-bold text-gray-900">Latest News</h2>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-500 font-medium">6 of 6</span>
                <div className="hidden md:flex space-x-2">
                  <button onClick={() => scroll('left')} className="w-9 h-9 flex items-center justify-center bg-white border border-gray-200 rounded-full shadow hover:shadow-md hover:scale-105 transition-all text-gray-700">
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button onClick={() => scroll('right')} className="w-9 h-9 flex items-center justify-center bg-white border border-gray-200 rounded-full shadow hover:shadow-md hover:scale-105 transition-all text-gray-700">
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

{/* Horizontal Scroll Container */}
<div className="relative group">
  <div 
    ref={scrollRef}
    className="flex space-x-6 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide px-4 pb-8"
  >
    {[
      {
        tag: "News",
        tagColor: "bg-blue-500",
        source: "The Hans India",
        readTime: "3",
        img: "/gallery/1.png",
        title: "OU's UCE partners with AI LINC to upskill students in AI, ML, and data analytics",
        desc: "Osmania University's College of Engineering (UCE) has signed an MoA with AI LINC Technologies to upskill students in Artificial Intelligence, Machine Learning, and Data Analytics."
      },
      {
        tag: "Achievement",
        tagColor: "bg-red-500",
        source: "AI Linc",
        readTime: "2",
        img: "/gallery/3.png",
        title: "AI Linc Successfully Conducts Workshops to Drive AI Awareness",
        desc: "AI Linc has successfully organized comprehensive workshops across multiple educational institutions, focusing on building AI awareness among faculty and students."
      },
      {
        tag: "Partnership",
        tagColor: "bg-blue-500",
        source: "AI Linc News",
        readTime: "4",
        img: "/gallery/2.png",
        title: "AI for Education – Helping Institutions Adopt AI in Classrooms",
        desc: "AI Linc's revolutionary 'AI for Education' initiative is transforming traditional classrooms by integrating cutting-edge artificial intelligence tools."
      },
      {
        tag: "Partnership",
        tagColor: "bg-blue-500",
        source: "AI Linc Official",
        readTime: "3",
        img: "/gallery/15.png",
        title: "Collaboration with Universities to Bring AI-Powered Training for Students",
        desc: "AI Linc has forged strategic partnerships with leading universities nationwide to deliver specialized AI-powered training programs."
      },
      {
        tag: "Event",
        tagColor: "bg-orange-500",
        source: "Microsoft News",
        readTime: "5",
        img: "/gallery/23.png",
        title: "AI Linc CEO Invited as Guest Speaker at Microsoft",
        desc: "The CEO of AI Linc was honored with an invitation to speak at Microsoft's prestigious technology conference, highlighting innovations in educational AI."
      },
      {
        tag: "Update",
        tagColor: "bg-purple-500",
        source: "AI Linc Blog",
        readTime: "3",
        img: "/gallery/19.png",
        title: "AI Linc Plans to Integrate 50+ AI Tools into Platform by Next Year",
        desc: "AI Linc announces ambitious expansion plans to integrate over 50 advanced AI tools into its comprehensive platform by 2026."
      }
    ].map((item, index) => (
      <NewsCard 
        key={index}
        tag={item.tag}
        tagColor={item.tagColor}
        source={item.source}
        readTime={item.readTime}
        title={item.title}
        desc={item.desc}
        img={item.img}
      />
    ))}
  </div>
</div>
          </div>

          {/* --- SECTION 2: AI LINC IN ACTION (DEMO) --- */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                  See <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">AI Linc </span> in Action
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Watch our comprehensive product demo to understand how AI Linc transforms educational institutions with cutting-edge AI and ML solutions.
                </p>
              </div>

              {/* White Feature Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                <h4 className="text-lg font-bold text-gray-800 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <Eye className="w-4 h-4 text-blue-600" />
                  </span>
                  What You'll See:
                </h4>
                <ul className="space-y-4">
                  {[
                    "The problem colleges face with AI adoption",
                    "AI Linc as the complete solution",
                    "White-label app demo (student & admin side)",
                    "Courses, certifications & placement assistance"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start group cursor-pointer">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0 group-hover:scale-125 transition-transform"></span>
                      <span className="text-gray-700 text-sm font-medium group-hover:text-blue-600 transition-colors">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Green Benefits Card */}
              <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-6 shadow-lg border border-green-500 hover:shadow-2xl transition-all duration-300">
                <h4 className="text-lg font-bold text-white mb-6 flex items-center">
                  <span className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3 shadow-lg">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </span>
                  Key Benefits:
                </h4>
                <ul className="space-y-4">
                  {[
                    "NAAC score improvement",
                    "Student testimonials & success stories",
                    "Faculty training & development",
                    "Complete digital transformation"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start group cursor-pointer">
                      <span className="text-green-200 mr-3 flex-shrink-0 font-bold text-lg group-hover:text-white">✓</span>
                      <span className="text-green-50 text-sm font-medium group-hover:text-white transition-colors">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Video Player Side */}
            <div className="relative">
              <div className="relative bg-gradient-to-r from-gray-200 to-gray-300 rounded-[2rem] p-4 shadow-2xl">
                <div className="bg-gray-400 rounded-2xl p-3">
                  <div className="bg-black rounded-xl aspect-video relative overflow-hidden group shadow-inner">
                    <iframe 
                      src="https://www.youtube.com/embed/enYDlLwAF5I?autoplay=0&rel=0" 
                      title="AI Linc Explainer Video" 
                      frameBorder="0" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen
                      className="absolute inset-0 w-full h-full rounded-xl"
                    ></iframe>
                  </div>
                </div>
                {/* Macbook Base Visual Detail */}
                <div className="bg-gray-400 rounded-b-xl h-3 mx-8 shadow-md"></div>
              </div>

              {/* Floating Decorative Icons (The Video/Lightning icons from HTML) */}
              <motion.div 
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-xl flex items-center justify-center z-20"
              >
                <Video className="w-8 h-8 text-white" />
              </motion.div>

              <motion.div 
                animate={{ x: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-8 -left-8 w-14 h-14 bg-gradient-to-br from-green-500 to-teal-600 rounded-full shadow-xl flex items-center justify-center z-20"
              >
                <Zap className="w-6 h-6 text-white" />
              </motion.div>

              <div className="absolute top-8 left-8 bg-black/70 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-bold tracking-widest z-20 border border-white/10 uppercase">
                Demo
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;