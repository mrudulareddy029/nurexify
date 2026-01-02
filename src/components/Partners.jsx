import React from 'react';
import { motion } from 'framer-motion';

// --- Icons Extracted from Source ---
const Icons = {
  Handshake: () => (
    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
    </svg>
  ),
  Corporate: () => (
    <svg className="w-16 h-16 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
    </svg>
  ),
  Education: () => (
    <svg className="w-16 h-16 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"></path>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01-.665-6.479L12 14z"></path>
    </svg>
  ),
  Tech: () => (
    <svg className="w-16 h-16 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
    </svg>
  ),
  ArrowRight: () => (
    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
    </svg>
  ),
  Step1: () => (
    <svg className="w-12 h-12 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
    </svg>
  ),
  Step2: () => (
    <svg className="w-12 h-12 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
    </svg>
  ),
  Step3: () => (
    <svg className="w-12 h-12 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
    </svg>
  ),
  Chat: () => (
    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
    </svg>
  ),
  Download: () => (
    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
    </svg>
  )
};

const PartnerCard = ({ 
  title, 
  subtitle, 
  desc, 
  icon: Icon, 
  features, 
  benefits, 
  buttonText, 
  colors 
}) => {
  return (
    <motion.div 
      whileHover={{ y: -12, scale: 1.02 }}
      className="group relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 p-8 overflow-hidden cursor-pointer"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${colors.bgGradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
      <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <div className="relative z-10">
        <div className="mb-6 flex justify-center">
          <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow duration-300">
            <Icon />
          </div>
        </div>

        <div className="text-center mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
          <p className={`text-sm font-semibold bg-gradient-to-r ${colors.textGradient} bg-clip-text text-transparent mb-4`}>
            {subtitle}
          </p>
          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            {desc}
          </p>
        </div>

        <div className="mb-6">
          <p className="text-xs text-gray-500 mb-3 text-center font-semibold tracking-wide">Key Features</p>
          <div className="grid grid-cols-2 gap-2">
            {features.map((feature, idx) => (
              <div key={idx} className="text-xs bg-gradient-to-r from-gray-50 to-gray-100 text-gray-700 px-2 py-2 rounded-lg text-center border border-gray-200 font-medium">
                {feature}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <p className="text-xs text-gray-500 mb-3 text-center font-semibold tracking-wide">Partnership Benefits</p>
          <div className="space-y-2">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-center text-xs text-gray-600">
                <motion.div 
                  animate={{ scale: [1, 1.15, 1] }} 
                  transition={{ repeat: Infinity, duration: 2, delay: idx * 0.2 }}
                  className={`w-1.5 h-1.5 bg-gradient-to-r ${colors.dotGradient} rounded-full mr-2 flex-shrink-0`}
                ></motion.div>
                {benefit}
              </div>
            ))}
            <div className="text-xs text-gray-400 text-center">+2 more benefits</div>
          </div>
        </div>

        <button className={`w-full px-6 py-3 bg-gradient-to-r ${colors.buttonGradient} text-white rounded-xl font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden`}>
          <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></div>
          <a href="/#contact" className="relative flex items-center justify-center">
            {buttonText}
            <Icons.ArrowRight />
          </a>
        </button>
      </div>
    </motion.div>
  );
};

const Partners = () => {
  const svgPattern = `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236366f1' fill-opacity='1'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`;

  const cardsData = [
    {
      title: "Corporate Training Partners",
      subtitle: "Enterprise Learning Solutions",
      desc: "Transform your workforce with AI Linc's comprehensive training programs. Perfect for companies looking to upskill employees in cutting-edge technologies.",
      icon: Icons.Corporate,
      features: ["Tailored Learning Paths", "Real-time Analytics", "Industry Certifications", "Team Management Tools"],
      benefits: ["Custom curriculum development", "Dedicated success manager", "Bulk enrollment discounts"],
      buttonText: "Become a Corporate Partner",
      colors: {
        bgGradient: "from-blue-600 to-indigo-700",
        textGradient: "from-blue-600 to-indigo-700",
        dotGradient: "from-blue-600 to-indigo-700",
        buttonGradient: "from-blue-600 to-indigo-700"
      }
    },
    {
      title: "Educational Institution Partners",
      subtitle: "Academic Excellence Program",
      desc: "Integrate AI Linc's industry-relevant curriculum into your academic programs. Enhance student outcomes with practical, job-ready skills.",
      icon: Icons.Education,
      features: ["Faculty Development", "Placement Support", "Curriculum Integration", "Research Collaboration"],
      benefits: ["Faculty training & certification", "Student placement assistance", "Curriculum integration support"],
      buttonText: "Join Academic Network",
      colors: {
        bgGradient: "from-purple-600 to-pink-600",
        textGradient: "from-purple-600 to-pink-600",
        dotGradient: "from-purple-600 to-pink-600",
        buttonGradient: "from-purple-600 to-pink-600"
      }
    },
    {
      title: "Technology Integration Partners",
      subtitle: "Platform & API Partnerships",
      desc: "Integrate AI Linc's learning solutions into your platform or offer white-label training programs to your customers.",
      icon: Icons.Tech,
      features: ["API Integration", "White-label Options", "Revenue Sharing", "Technical Support"],
      benefits: ["API access & documentation", "White-label solutions", "Revenue sharing models"],
      buttonText: "Explore Tech Partnership",
      colors: {
        bgGradient: "from-green-600 to-teal-600",
        textGradient: "from-green-600 to-teal-600",
        dotGradient: "from-green-600 to-teal-600",
        buttonGradient: "from-green-600 to-teal-600"
      }
    }
  ];

  return (
    <section id="solutions" className="py-24 bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/40 relative overflow-hidden">
      
      {/* --- DRIFTING BACKGROUND PATTERN --- */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <motion.div 
          className="absolute inset-0"
          style={{ backgroundImage: svgPattern }}
          animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* --- FLOATING DECORATIVE BLUR ORBS --- */}
      <motion.div 
        animate={{ x: [0, 20, 0], y: [0, -25, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-2xl"
      />
      <motion.div 
        animate={{ x: [0, -40, 0], y: [0, 50, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-2xl"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Header Section */}
        <div className="text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-100/80 to-purple-100/80 backdrop-blur-sm rounded-full mb-6 border border-indigo-200/30 shadow-lg"
          >
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
              className="w-6 h-6 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full mr-3 flex items-center justify-center shadow-md"
            >
              <Icons.Handshake />
            </motion.div>
            <span className="text-sm font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-wide">
              Collaboration Opportunities
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-6"
          >
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Partner with AI Linc</span>
            <br />
            <span>and Transform Education</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Join forces with AI Linc to deliver world-class technology education. Whether you're a corporation, educational institution, or technology company, we have the perfect partnership model for you.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cardsData.map((card, index) => (
            <PartnerCard key={index} {...card} />
          ))}
        </div>

        {/* How It Works Section */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">How It Works</h3>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              Our streamlined partnership process gets you started quickly and efficiently
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { id: "01", icon: Icons.Step1, title: "Apply & Connect", text: "Submit your partnership application and connect with our dedicated partnership team." },
              { id: "02", icon: Icons.Step2, title: "Collaborate & Plan", text: "Work together to define partnership goals, requirements, and implementation timeline." },
              { id: "03", icon: Icons.Step3, title: "Launch & Grow", text: "Go live with your partnership program and scale together with ongoing support." }
            ].map((step, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl border border-white/20 text-center relative overflow-hidden group shadow-sm hover:shadow-md transition-all"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="flex justify-center mb-4"><step.icon /></div>
                  <div className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">{step.id}</div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{step.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-white relative overflow-hidden"
        >
          <div 
            className="absolute inset-0 opacity-10" 
            style={{
              backgroundImage: 'radial-gradient(circle at 25% 25%, white 2px, transparent 2px)',
              backgroundSize: '50px 50px',
              backgroundPosition: '89.8575% 89.8575%'
            }}
          ></div>
          <div className="relative z-10 text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Partner with Us?</h3>
            <p className="text-base text-indigo-100 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can work together to deliver exceptional learning experiences and drive mutual growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/#contact">
                <button className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold text-base shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center group">
                  <span>Schedule a Partnership Call</span>
                  <Icons.Chat />
                </button>
              </a>
              <a target="_blank" href="https://drive.google.com/file/d/10k-1w7lltuFKSRnzvRBsSN_Mas5K7-6G/view?usp=drive_link">
                <button className="px-8 py-4 border-2 border-white/30 text-white rounded-xl font-bold text-base hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center cursor-pointer">
                  <span>Download Partnership Guide</span>
                  <Icons.Download />
                </button>
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Partners;