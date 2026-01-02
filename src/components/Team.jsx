import React from 'react';
import { motion } from 'framer-motion';

const Team = () => {
  return (
    <section id="team" className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* === HEADER SECTION === */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100/80 to-purple-100/80 backdrop-blur-sm rounded-full mb-6 border border-blue-200/30 shadow-lg"
          >
            <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mr-3 flex items-center justify-center shadow-md">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
              </svg>
            </div>
            <span className="text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent tracking-wide">
              MEET OUR TEAM & PROMOTERS
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-6 tracking-tight"
          >
            The people shaping <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">AI Linc</span>
            <br />
            across learning, partnerships, and community
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8"
          >
            Meet the leaders, instructors, and promoters who bring MAANG experience, program excellence, and global partnerships to every learner journey.
          </motion.p>

          {/* Trust Bar: Trainer Logos */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="flex justify-center items-center space-x-6 mb-12"
          >
            <span className="text-base font-semibold text-gray-500">Our trainers work at:</span>
            <div className="flex items-center space-x-4">
              {/* Microsoft */}
              <div className="w-10 h-10 bg-white rounded-full p-2 shadow-md border border-gray-100 flex items-center justify-center hover:scale-110 transition-transform">
                <svg viewBox="0 0 48 48" className="w-6 h-6"><path fill="#F25022" d="M2 2h20v20H2z"/><path fill="#7FBA00" d="M26 2h20v20H26z"/><path fill="#00A4EF" d="M2 26h20v20H2z"/><path fill="#FFB900" d="M26 26h20v20H26z"/></svg>
              </div>
              {/* Google */}
              <div className="w-10 h-10 bg-white rounded-full p-2 shadow-md border border-gray-100 flex items-center justify-center hover:scale-110 transition-transform">
                <svg className="w-6 h-6" viewBox="0 0 533.5 544.3"><path fill="#4285F4" d="M533.5 278.4c0-18.6-1.5-37.4-4.6-55.5H272.1v105h147.3c-6.3 34.1-25.5 62.9-54.6 82.1v68h88.4c51.8-47.7 80.3-118.1 80.3-199.6z"/><path fill="#34A853" d="M272.1 544.3c73.6 0 135.5-24.4 180.6-66.5l-88.4-68c-24.6 16.5-56.3 26-92.2 26-70.9 0-131-47.9-152.4-112.1H30v70.6c45.6 90.5 140.4 149.9 242.1 149.9z"/><path fill="#FBBC05" d="M119.7 323.7c-10.5-31.5-10.5-65.4 0-96.9V156.2H30c-42.5 84.9-42.5 185.3 0 270.2l89.7-68.7z"/><path fill="#EA4335" d="M272.1 107.7c39.9-.6 78.3 13.9 107.5 40.8l80.5-80.5C411.8 24.5 343.3-1.6 272.1 0 170.4 0 75.6 59.4 30 149.9l89.7 70.6c21.4-64.2 81.5-112.1 152.4-112.8z"/></svg>
              </div>
              {/* Amazon */}
              <div className="w-10 h-10 bg-white rounded-full p-2 shadow-md border border-gray-100 flex items-center justify-center hover:scale-110 transition-transform">
                <svg viewBox="0 0 48 48" className="w-7 h-7"><path fill="#FFB300" d="M39.6,39c-4.2,3.1-10.5,5-15.6,5c-7.3,0-13.8-2.9-18.8-7.4c-0.4-0.4,0-0.8,0.4-0.6c5.4,3.1,11.5,4.9,18.3,4.9c4.6,0,10.4-1,15.1-3C39.7,37.7,40.3,38.5,39.6,39z"/><path fill="#37474F" d="M36.9,29.8c-1-1.3-2-2.4-2-4.9v-8.3c0-3.5,0-6.6-2.5-9c-2-1.9-5.3-2.6-7.9-2.6C19,5,14.2,7.2,13,13.4c-0.1,0.7,0.4,1,0.8,1.1l5.1,0.6c0.5,0,0.8-0.5,0.9-1c0.4-2.1,2.1-3.1,4.1-3.1c1.1,0,3.2,0.6,3.2,3v3c-3.2,0-6.6,0-9.4,1.2c-3.3,1.4-5.6,4.3-5.6,8.6c0,5.5,3.4,8.2,7.8,8.2c3.7,0,5.9-0.9,8.8-3.8c0.9,1.4,1.3,2.2,3,3.7c0.4,0.2,0.9,0.2,1.2-0.1l0,0c1-0.9,2.9-2.6,4-3.5C37.4,30.9,37.3,30.3,36.9,29.8z"/></svg>
              </div>
            </div>
          </motion.div>
        </div>

        {/* === WHY CHOOSE ELITE TRAINING TEAM SECTION === */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-xl border border-white/20 relative overflow-hidden group"
        >
          <div className="text-center mb-8 relative z-10">
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-4">
              Why Choose Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Elite Training Team</span>
            </h2>
          </div>

          <div className="max-w-5xl mx-auto space-y-6 text-center relative z-10">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              
              {/* Feature 1: MAANG Expertise */}
              <div className="space-y-4">
                <div className="flex items-center justify-center md:justify-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438z"></path>
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Global MAANG Expertise</h3>
                </div>
                <p className="text-gray-600 text-left leading-relaxed">
                  Our trainers are certified professionals from leading tech giants like Microsoft, Google, Amazon, and Oracle with 8–15 years of Fortune 500 experience. 90% hold multiple international certifications (AWS, Azure, Salesforce, AI/ML).
                </p>
              </div>

              {/* Feature 2: Personalized & Global */}
              <div className="space-y-4">
                <div className="flex items-center justify-center md:justify-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Personalized & Global</h3>
                </div>
                <p className="text-gray-600 text-left leading-relaxed">
                  Experience hands-on guidance, real-time doubt solving, and career mentoring from tutors across India, US, UK, and Middle East. Our placement-oriented approach ensures content directly matches industry job requirements.
                </p>
              </div>

            </div>
          </div>

          {/* Background Highlight for Feature Box */}
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;