import React from 'react';
import { Play, ArrowRight, ExternalLink } from 'lucide-react';

// --- Brand Icons (Microsoft, Google, IBM) ---
const Icons = {
  Microsoft: () => (
    <svg viewBox="0 0 48 48" className="w-4 h-4 mr-2">
      <path fill="#F25022" d="M2 2h20v20H2z"></path>
      <path fill="#7FBA00" d="M26 2h20v20H26z"></path>
      <path fill="#00A4EF" d="M2 26h20v20H2z"></path><path fill="#FFB900" d="M26 26h20v20H26z"></path>
    </svg>
  ),
  Google: () => (
    <svg viewBox="0 0 533.5 544.3" className="w-4 h-4 mr-2">
      <path fill="#4285F4" d="M533.5 278.4c0-18.6-1.5-37.4-4.6-55.5H272.1v105h147.3c-6.3 34.1-25.5 62.9-54.6 82.1v68h88.4c51.8-47.7 80.3-118.1 80.3-199.6z"></path>
      <path fill="#34A853" d="M272.1 544.3c73.6 0 135.5-24.4 180.6-66.5l-88.4-68c-24.6 16.5-56.3 26-92.2 26-70.9 0-131-47.9-152.4-112.1H30v70.6c45.6 90.5 140.4 149.9 242.1 149.9z"></path>
      <path fill="#FBBC05" d="M119.7 323.7c-10.5-31.5-10.5-65.4 0-96.9V156.2H30c-42.5 84.9-42.5 185.3 0 270.2l89.7-68.7z"></path>
      <path fill="#EA4335" d="M272.1 107.7c39.9-.6 78.3 13.9 107.5 40.8l80.5-80.5C411.8 24.5 343.3-1.6 272.1 0 170.4 0 75.6 59.4 30 149.9l89.7 70.6c21.4-64.2 81.5-112.1 152.4-112.8z"></path>
    </svg>
  ),
  IBM: () => (
    <svg viewBox="0 0 48 48" className="w-4 h-4 mr-2">
      <path fill="#3f51b5" d="M48 16L48 14 40.469 14 39.809 16zM33 31L33 29 29 29 27 29 27 31zM39.766 28L40.51 26 34.51 26 35.266 28zM29 26H33V28H29zM29 23H33V25H29zM42 29L42 31 48 31 48 29 46 29zM36.181 19L35.521 17 27 17 27 19 29 19zM37.17 22L36.51 20 29 20 29 22zM33.378 23L34.133 25 40.883 25 41.628 23zM42 23H46V25H42zM27 32H33V34H27zM35.191 16L34.531 14 27 14 27 16zM36.776 32L37.531 34 38.276 32zM42 32H48V34H42zM39.479 17L38.819 19 46 19 48 19 48 17zM39.393 29L35.643 29 36.398 31 38.648 31zM42 26H46V28H42zM38.49 20L37.83 22 46 22 46 20zM0 14H8V16H0zM0 17H8V19H0zM2 20H6V22H2zM2 23H6V25H2zM2 26H6V28H2zM0 29H8V31H0zM0 32H8V34H0zM10 17H18V19H10zM24.977 16c-.913-1.208-2.347-2-3.977-2H10v2h7.023H24.977z"></path>
      <path fill="#3f51b5" d="M25.578 17h-9.131C16.171 17.613 16 18.283 16 19h10C26 18.288 25.846 17.613 25.578 17zM23.975 23H12v2h11.973c-.833-.62-1.854-1-2.973-1C22.119 24 23.142 23.621 23.975 23zM17.023 32H10v2h11c1.63 0 3.065-.792 3.977-2H17.023zM18 29h-2-6v2h6.447H18h7.578C25.846 30.387 26 29.712 26 29H18zM21 20c0 0 0 .083 0 1s-1 1-1 1h4.979c.441-.584.77-1.257.921-2H21zM12 20H17V22H12z"></path>
      <g><path fill="#3f51b5" d="M21 28h4.885c-.156-.738-.467-1.418-.907-2H20c0 0 1 .167 1 1S21 28 21 28zM12 26H17V28H12z"></path></g>
    </svg>
  )
};

// --- Reusable Video Card ---
const VideoCard = ({ title, desc, image, link, regLink }) => (
  <div className="group relative rounded-2xl shadow-lg overflow-hidden bg-white hover:-translate-y-1 transition-transform duration-300">
    <div className="relative w-full aspect-video">
      <img src={image} alt={title} className="w-full h-full object-cover rounded-t-2xl" />
      <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer">
        <Play className="w-20 h-20 text-white fill-current drop-shadow-lg" />
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-2xl font-bold mb-3 text-gray-900">{title}</h3>
      <p className="text-gray-600 mb-6 leading-relaxed">{desc}</p>
      <div className="flex flex-col sm:flex-row gap-3">
        <a href={link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors">
          Watch on YouTube
          <ExternalLink className="w-5 h-5 ml-2" />
        </a>
        <a href={regLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg transition-all">
          Book Your Slot
        </a>
      </div>
    </div>
  </div>
);

// --- Reusable Course Card ---
const CourseCard = ({ title, subtitle, tags, progress, stats, nextTopic, duration, enrollLink, theme }) => {
  const themes = {
    blue: { bg: "from-blue-50 to-blue-100", circle: "text-blue-500", iconBg: "bg-blue-100", iconColor: "text-blue-600" },
    green: { bg: "from-green-50 to-green-100", circle: "text-green-500", iconBg: "bg-green-100", iconColor: "text-green-600" },
    orange: { bg: "from-orange-50 to-orange-100", circle: "text-orange-500", iconBg: "bg-orange-100", iconColor: "text-orange-600" },
    indigo: { bg: "from-indigo-50 to-indigo-100", circle: "text-indigo-500", iconBg: "bg-indigo-100", iconColor: "text-indigo-600" }
  };
  
  const t = themes[theme];
  
  // Calculate SVG stroke offset for progress circle
  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress.percent / 100) * circumference;

  return (
    <div className={`w-full bg-gradient-to-br ${t.bg} border border-gray-200 rounded-2xl shadow-lg p-6 h-full hover:shadow-xl transition-shadow duration-300`}>
      <div className="flex justify-between items-start mb-6">
        <div className="flex-1">
          <h1 className="text-xl font-bold text-gray-900 mb-3">{title}</h1>
          <div className="space-y-2">
            <p className="text-sm text-gray-600 uppercase tracking-wide font-medium">{subtitle}</p>
            <div className="flex flex-wrap gap-2">
              {tags.map((Tag, idx) => (
                <span key={idx} className="inline-flex items-center px-2 py-1 bg-white border border-gray-300 rounded-md text-xs font-medium text-gray-700 shadow-sm">
                  {Tag.icon} {Tag.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="relative w-12 h-12">
            <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 32 32">
              <circle cx="16" cy="16" r={radius} stroke="currentColor" strokeWidth="2" fill="transparent" className="text-gray-200" />
              <circle cx="16" cy="16" r={radius} stroke="currentColor" strokeWidth="2" fill="transparent" className={t.circle} strokeDasharray={circumference} strokeDashoffset={offset} />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold text-gray-700">{progress.percent}%</span>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-800 mb-1">Course Progress</h3>
            <p className="text-xs text-gray-600">{progress.completed}/{progress.total} videos</p>
          </div>
        </div>

        <div className="flex space-x-4">
          {[
            { val: stats.days, label: 'Days', iconColor: 'text-orange-600' },
            { val: stats.badges, label: 'Badges', iconColor: 'text-yellow-600' },
            { val: stats.videos, label: 'Videos', iconColor: 'text-blue-600' }
          ].map((item, idx) => (
            <div key={idx} className="text-center flex flex-col items-center">
              <div className={`flex items-center justify-center w-8 h-8 ${t.iconBg} rounded-full mb-1.5`}>
                <div className={`w-2 h-2 rounded-full ${item.iconColor} bg-current`}></div>
              </div>
              <div className="text-sm font-bold text-gray-800 leading-none">{item.val}</div>
              <div className="text-xs text-gray-600 mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 space-y-1 text-xs text-gray-600 mb-6">
        <p><span className="font-semibold text-gray-800">Next:</span> {nextTopic}</p>
        <p><span className="font-semibold text-gray-800">Duration:</span> {duration}</p>
      </div>

      <a href={enrollLink} target="_blank" className="block w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg text-center text-sm">
        Enroll Now
      </a>
    </div>
  );
};

const Courses = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header --- */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Hands-On Learning with <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Real-World Outcomes</span>
          </h2>
        </div>

        {/* --- Video Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-20">
          <VideoCard 
            title="Build a Website with AI (No Coding)"
            desc="Learn to create stunning, functional websites using Agentic AI, without writing a single line of code."
            image="https://img.youtube.com/vi/6H2vFc8cbqQ/maxresdefault.jpg"
            link="https://youtu.be/6H2vFc8cbqQ"
            regLink="/workshop-registration"
          />
          <VideoCard 
            title="Master Top AI Tools"
            desc="A deep dive into industry-leading AI tools like Lovable.ai, Heygen, and Zapier to automate and innovate."
            image="https://img.youtube.com/vi/iWNTkX5P-JI/maxresdefault.jpg"
            link="https://youtu.be/iWNTkX5P-JI"
            regLink="/workshop-registration"
          />
        </div>

        {/* --- Free Courses Section --- */}
        <div>
          <h3 className="text-4xl font-bold text-gray-800 mb-2 text-center">Start with Our Free Courses</h3>
          <p className="text-center text-gray-600 mb-12 text-lg font-semibold">Kickstart your AI & Data journey - No cost, lifetime access</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-5xl mx-auto">
            <CourseCard 
              title="SQL for Beginners"
              subtitle="Master database fundamentals"
              theme="blue"
              tags={[
                { icon: <Icons.Microsoft />, label: "Microsoft" },
                { icon: <Icons.IBM />, label: "IBM" },
                { icon: <Icons.Google />, label: "Google" }
              ]}
              progress={{ percent: 23, completed: 15, total: 65 }}
              stats={{ days: 7, badges: 4, videos: 15 }}
              nextTopic="JOIN Operations & Relationships"
              duration="8 min"
              enrollLink="https://app.ailinc.com/course/sql-fundamentals"
            />
            <CourseCard 
              title="Excel Essentials"
              subtitle="Data analysis & automation"
              theme="green"
              tags={[
                { icon: <Icons.Microsoft />, label: "Microsoft" },
                { icon: <Icons.IBM />, label: "IBM" },
                { icon: <Icons.Google />, label: "Google" }
              ]}
              progress={{ percent: 45, completed: 28, total: 62 }}
              stats={{ days: 5, badges: 3, videos: 28 }}
              nextTopic="Advanced Formulas & Functions"
              duration="12 min"
              enrollLink="https://app.ailinc.com/course/excel-for-data"
            />
            <CourseCard 
              title="Tableau Visualization"
              subtitle="Create stunning dashboards"
              theme="orange"
              tags={[
                { icon: <Icons.Microsoft />, label: "Microsoft" },
                { icon: <Icons.IBM />, label: "IBM" },
                { icon: <Icons.Google />, label: "Google" }
              ]}
              progress={{ percent: 18, completed: 12, total: 67 }}
              stats={{ days: 7, badges: 1, videos: 12 }}
              nextTopic="Interactive Dashboard Design"
              duration="15 min"
              enrollLink="https://app.ailinc.com/course/tableau-visualization"
            />
            <CourseCard 
              title="Product Dev with Agentic AI"
              subtitle="Build AI-powered products"
              theme="indigo"
              tags={[
                { icon: <Icons.Microsoft />, label: "Microsoft" },
                { icon: <Icons.IBM />, label: "IBM" },
                { icon: <Icons.Google />, label: "Google" }
              ]}
              progress={{ percent: 67, completed: 42, total: 63 }}
              stats={{ days: 3, badges: 5, videos: 42 }}
              nextTopic="Multi-Agent System Architecture"
              duration="18 min"
              enrollLink="https://app.ailinc.com/course/agentic-ai-dev"
            />
          </div>
        </div>

        {/* --- Premium Banner --- */}
        <div className="mb-16">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-3xl shadow-2xl p-8 md:p-12 text-white relative overflow-hidden">
              
              {/* Background Shapes */}
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-8 right-8 w-32 h-32 border-2 border-white rounded-full"></div>
                <div className="absolute bottom-8 left-8 w-24 h-24 bg-white rounded-full"></div>
                <div className="absolute top-1/2 left-1/4 w-16 h-16 border-2 border-white transform rotate-45"></div>
              </div>

              <div className="relative z-10 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full mb-8">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd"></path>
                  </svg>
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready for Premium Courses?</h3>
                <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto leading-relaxed">
                  Unlock advanced AI courses, get personalized mentorship, work on industry projects, and secure guaranteed placements.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                  {[
                    { val: "50+", label: "Premium Courses" },
                    { val: "1:1", label: "Mentorship" },
                    { val: "100+", label: "Industry Projects" },
                    { val: "10K+", label: "Success Stories" }
                  ].map((stat, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-2xl md:text-3xl font-bold text-yellow-300 mb-1">{stat.val}</div>
                      <div className="text-sm text-purple-200">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <a href="https://app.ailinc.com" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center justify-center px-8 py-4 bg-white text-purple-700 font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-gray-50">
                  <span>Explore All Courses</span>
                  <div className="ml-3 group-hover:translate-x-1 transition-transform duration-200">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* --- Final CTA Box --- */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 text-center">
          <h3 className="text-2xl font-extrabold mb-2 text-gray-900">Advance Your Career with Our Flagship Program</h3>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6 font-semibold">Get mentorship, industry projects & guaranteed internships.</p>
          <a href="#contact" className="inline-block px-8 py-3 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg shadow-lg transition">
            Contact Us to Enroll
          </a>
        </div>

      </div>
    </section>
  );
};

export default Courses;