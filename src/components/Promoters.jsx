import React from 'react';

// --- Icons & SVGs ---
const StarIcon = () => (
  <svg className="w-5 h-5 text-white drop-shadow-sm" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
  </svg>
);

const MicrosoftLogo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5">
    <path fill="#F25022" d="M2 2h20v20H2z"></path>
    <path fill="#7FBA00" d="M26 2h20v20H26z"></path>
    <path fill="#00A4EF" d="M2 26h20v20H2z"></path>
    <path fill="#FFB900" d="M26 26h20v20H26z"></path>
  </svg>
);

const LinkedInIcon = () => (
  <svg className="h-4 w-4 relative z-10" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path>
  </svg>
);

const InfoIconPurple = () => (
  <svg className="w-4 h-4 text-fuchsia-500 opacity-60 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
  </svg>
);

const InfoIconAmber = () => (
  <svg className="w-4 h-4 text-amber-600 opacity-70 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
  </svg>
);


// --- The Reusable Card Component ---
const PromoterCard = ({ data }) => {
  const { name, title, subtitle, location, image, linkedin, experienceText, roleText, tags, hasMicrosoftBadge, footerTitle } = data;

  return (
    <article className="group relative mx-auto w-full max-w-md overflow-hidden rounded-[32px] border-2 border-fuchsia-300/60 bg-gradient-to-br from-white via-fuchsia-50/30 to-indigo-50/30 p-8 shadow-[0_25px_60px_rgba(139,92,246,0.25)] backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_80px_rgba(139,92,246,0.4)] hover:scale-[1.02]">
      
      {/* --- Background Decorations & Hover Effects --- */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-fuchsia-200/20 to-transparent rounded-bl-full opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-indigo-200/20 to-transparent rounded-tr-full opacity-50"></div>
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.3),transparent_50%)] bg-[length:40px_40px]"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/10 via-purple-500/5 to-indigo-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
      <div className="absolute -inset-0.5 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 rounded-[32px] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-30"></div>
      <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-400/20 via-purple-400/20 to-indigo-400/20 rounded-[32px] opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-50"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>

      {/* --- Main Content --- */}
      <div className="relative z-10">
        
        {/* Header: Image & Name */}
        <div className="flex items-start gap-5 mb-6">
          <div className="relative">
            {/* Image Ring Animations */}
            <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-500 to-indigo-500 rounded-3xl blur opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute -inset-2 bg-gradient-to-r from-fuchsia-400/40 to-indigo-400/40 rounded-3xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            {/* Image Container */}
            <div className="relative h-24 w-24 rounded-3xl bg-gradient-to-br from-fuchsia-500 to-indigo-500 p-1 shadow-2xl ring-4 ring-white/80">
              <div className="h-full w-full rounded-3xl overflow-hidden bg-slate-100 relative">
                <img alt={name} loading="lazy" width="96" height="96" className="h-full w-full object-cover" src={image} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
            
            {/* Star Badge */}
            <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full p-1.5 shadow-lg ring-2 ring-white/50">
              <StarIcon />
              <div className="absolute inset-0 rounded-full bg-white/30 animate-ping opacity-75"></div>
            </div>
          </div>

          {/* Name & Title Info */}
          <div className="flex-1 pt-2">
            <h3 className="text-2xl font-black text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-fuchsia-600 group-hover:to-indigo-600 transition-all duration-300">
              {name}
            </h3>
            <div className="relative inline-block">
              <p className="text-base font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-600 to-indigo-600 mb-1 relative z-10">
                {title}
              </p>
              <div className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-gradient-to-r from-fuchsia-400/50 to-indigo-400/50 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </div>
            <p className="text-sm font-semibold text-gray-600 mb-2 leading-relaxed">{subtitle}</p>
            {location && (
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-500 flex items-center gap-1.5 mt-2 group-hover:text-fuchsia-600 transition-colors duration-300">
                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>
                {location}
              </p>
            )}
          </div>
        </div>

        {/* Optional Microsoft Badge */}
        {hasMicrosoftBadge && (
          <div className="relative mb-6 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 border border-indigo-200 px-4 py-2 text-xs font-bold text-indigo-700 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 hover:from-indigo-200 hover:to-purple-200">
              <MicrosoftLogo />
              Microsoft
            </span>
          </div>
        )}

        {/* Purple "Experience" Box */}
        <div className="relative mb-4 p-4 rounded-xl bg-gradient-to-r from-fuchsia-50/50 to-indigo-50/50 border border-fuchsia-100/50 group-hover:border-fuchsia-200/70 group-hover:shadow-md transition-all duration-300 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-400 to-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <InfoIconPurple />
            </div>
            <p className="text-sm font-semibold text-gray-800 leading-relaxed flex-1">
              {experienceText}
            </p>
          </div>
        </div>

        {/* Tags Area */}
        <div className="relative mb-4">
          {tags && tags.length > 0 ? (
            <>
              <p className="text-sm font-medium text-gray-700 leading-relaxed mb-3 group-hover:text-gray-800 transition-colors">Diverse experience across Bio-Research, Cleantech, and Integrated Solutions.</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {tags.map((tag, index) => (
                  <span key={index} className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold shadow-sm hover:shadow-md transition-all duration-300 ${tag.className}`}>
                    {tag.icon}
                    {tag.text}
                  </span>
                ))}
              </div>
            </>
          ) : (
            <p className="text-sm font-medium text-gray-700 leading-relaxed mb-3 group-hover:text-gray-800 transition-colors">AI Product Developer</p>
          )}
        </div>

        {/* Amber "Current Role" Box */}
        <div className="relative mb-6 p-4 rounded-xl bg-gradient-to-r from-amber-50/50 to-yellow-50/50 border border-amber-100/50 group-hover:border-amber-200/70 group-hover:shadow-md transition-all duration-300 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <InfoIconAmber />
            </div>
            <p className="text-xs font-medium text-gray-700 leading-relaxed flex-1">
              <span className="font-bold text-amber-700">Current Role:</span> {roleText}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="relative flex justify-between items-center border-t-2 border-fuchsia-200/60 pt-5 mt-2">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-fuchsia-500 to-indigo-500 opacity-60 group-hover:opacity-100 transition-opacity"></div>
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-600 to-indigo-600 group-hover:from-fuchsia-500 group-hover:to-indigo-500 transition-all duration-300">
              {footerTitle}
            </span>
          </div>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 text-xs font-bold text-white shadow-lg hover:shadow-xl transition-all relative overflow-hidden group/btn" tabIndex="0">
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700"></div>
            <LinkedInIcon />
            <span className="relative z-10">LinkedIn</span>
          </a>
        </div>

      </div>
    </article>
  );
};


// --- Main Section Component ---
const Promoters = () => {
  // Data for the two cards based on your HTML inputs
  const promotersData = [
    {
      name: "Sandeep Volam",
      title: "Chairman and Managing Director",
      subtitle: "Experienced Director associated with 11 companies spanning 14 years (2009–2023).",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80", // Replaced with a standard placeholder as the next/image url won't work
      linkedin: "https://www.linkedin.com/in/sandeep-volam-6237893",
      experienceText: "Experienced Director associated with 11 companies spanning 14 years (2009–2023).",
      roleText: "Currently a Director in four companies, including ARUDRA ECO VALLEY PRIVATE LIMITED and LEO HOMESTEAD PRIVATE LIMITED.",
      footerTitle: "Strategic Lead",
      hasMicrosoftBadge: false,
      tags: [
        { 
          text: "Bio-Research", 
          className: "bg-gradient-to-r from-green-100 to-emerald-100 border-green-200 text-green-700",
          icon: <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"></path></svg>
        },
        { 
          text: "Cleantech", 
          className: "bg-gradient-to-r from-blue-100 to-cyan-100 border-blue-200 text-blue-700",
          icon: <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"></path></svg>
        },
        { 
          text: "Integrated Solutions", 
          className: "bg-gradient-to-r from-purple-100 to-pink-100 border-purple-200 text-purple-700",
          icon: <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
        }
      ]
    },
    {
      name: "Shubham Lal",
      title: "SDE-2 & Founder",
      subtitle: "8 years",
      location: "Hyderabad, India",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80", // Placeholder
      linkedin: "https://www.linkedin.com/in/shubhamlal/",
      experienceText: "8 years",
      roleText: "Built AI products used by 10M+ users at Microsoft",
      footerTitle: "Strategic Lead",
      hasMicrosoftBadge: true,
      tags: [] // Empty tags displays "AI Product Developer"
    }
  ];

  return (
    <section id="promoters" className="py-24 bg-gradient-to-b from-white to-fuchsia-50/30 relative overflow-hidden">
       {/* Section Header */}
       <div className="text-center mb-16 relative z-10">
          <div className="inline-block px-4 py-1.5 rounded-full bg-fuchsia-50 border border-fuchsia-100 mb-6">
             <span className="text-[10px] md:text-xs font-black tracking-[0.2em] text-fuchsia-600 uppercase">
                Leaders and Promoters steering AI Linc Globally
             </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-tight">
            Visionary <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-600 to-indigo-600">Leadership</span>
          </h2>
        </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-wrap justify-center gap-10 lg:gap-16">
          {promotersData.map((data, index) => (
            <PromoterCard key={index} data={data} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Promoters;