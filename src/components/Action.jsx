import React from 'react';
import { Eye, CheckCircle2, Video, MessageCircle } from 'lucide-react';

const Action = () => {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT SIDE: Content & Cards */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                See <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">AI Linc</span> in Action
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Watch our comprehensive product demo to understand how AI Linc transforms educational institutions with cutting-edge AI and ML solutions.
              </p>
            </div>

            {/* Card 1: What You'll See (White) */}
            <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">What You'll See:</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "The problem colleges face with AI adoption",
                  "AI Linc as the complete solution",
                  "White-label app demo (student & admin side)",
                  "Courses, certifications & placement assistance"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2.5"></div>
                    <span className="text-gray-600 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 2: Key Benefits (Green) */}
            <div className="bg-[#00B050] rounded-2xl p-6 text-white shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold">Key Benefits:</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "NAAC score improvement",
                  "Student testimonials & success stories",
                  "Faculty training & development"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-white/80" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT SIDE: Video/Image Mockup */}
          <div className="relative mt-8 lg:mt-0">
            
            {/* Main Mockup Container */}
            <div className="relative bg-gray-100 rounded-3xl p-4 shadow-2xl border border-gray-200 aspect-[4/3] flex items-center justify-center overflow-hidden">
              {/* This mimics the dashboard screenshot */}
              <div className="w-full h-full bg-white rounded-xl shadow-inner border border-gray-200 overflow-hidden relative">
                
                {/* Mockup Header */}
                <div className="h-12 border-b border-gray-100 flex items-center px-4 justify-between bg-gray-50/50">
                  <div className="flex gap-2">
                    <div className="w-20 h-2 bg-gray-200 rounded-full"></div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-200"></div>
                </div>

                {/* Mockup Body Content */}
                <div className="p-4 grid grid-cols-3 gap-4">
                  {/* Sidebar */}
                  <div className="col-span-1 space-y-2 hidden sm:block">
                     <div className="h-8 bg-blue-600 rounded-lg w-full"></div>
                     <div className="h-4 bg-gray-100 rounded w-3/4"></div>
                     <div className="h-4 bg-gray-100 rounded w-1/2"></div>
                  </div>
                  {/* Main Area */}
                  <div className="col-span-3 sm:col-span-2 space-y-4">
                    <div className="flex gap-2">
                       <div className="flex-1 h-24 bg-gray-50 rounded-xl border border-gray-100 p-2">
                          <div className="h-2 w-8 bg-green-500 rounded mb-2"></div>
                          <div className="h-2 w-16 bg-gray-200 rounded"></div>
                       </div>
                       <div className="flex-1 h-24 bg-gray-50 rounded-xl border border-gray-100 p-2">
                          <div className="h-2 w-8 bg-blue-500 rounded mb-2"></div>
                          <div className="h-2 w-16 bg-gray-200 rounded"></div>
                       </div>
                    </div>
                    {/* Course Cards */}
                    <div className="h-32 bg-gray-50 rounded-xl border border-gray-100 p-4 relative">
                        <div className="absolute top-4 left-4 font-bold text-gray-400 text-xs">SQL Mastery</div>
                         {/* Play Button Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center bg-black/5 hover:bg-black/10 transition-colors cursor-pointer">
                           <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                             <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-black border-b-[6px] border-b-transparent ml-1"></div>
                           </div>
                        </div>
                    </div>
                  </div>
                </div>

                {/* Video Duration / Subtitles Overlay Mockup */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/80 text-white text-xs px-3 py-1 rounded-full backdrop-blur-md">
                  what's a weekly streak every time I do something
                </div>
              </div>

              {/* "Demo" Label Top Left */}
              <div className="absolute top-6 left-0 transform -translate-x-2 bg-black text-white text-xs font-bold px-4 py-1.5 rounded-r-full shadow-lg z-10">
                Demo
              </div>
            </div>

            {/* Floating Elements (Outside Container) */}
            
            {/* Top Right Video Icon */}
            <div className="absolute -top-6 -right-4 w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl shadow-purple-500/20 rotate-12 z-20">
              <Video className="text-white w-7 h-7" />
            </div>

            {/* Bottom Right Chat Bot */}
            <div className="absolute -bottom-8 -right-4 flex flex-col items-end gap-2 z-20">
              {/* Chat Bubble */}
              <div className="bg-white px-4 py-3 rounded-2xl rounded-tr-none shadow-xl border border-gray-100 mb-2 animate-bounce hover:animate-none cursor-pointer">
                 <p className="text-xs font-bold text-blue-600 mb-1">AI LINC BOT</p>
                 <p className="text-sm font-semibold text-gray-800">Hi, need help? Click here to chat.</p>
              </div>
              {/* Chat Icon */}
              <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition-transform">
                <MessageCircle className="text-white w-7 h-7" />
              </div>
            </div>

            {/* Decorative Green Circle */}
            <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-[#00B050] rounded-full flex items-center justify-center shadow-lg z-20">
               <div className="text-white font-bold text-xl">⚡</div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Action;