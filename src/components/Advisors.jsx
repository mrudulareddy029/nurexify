import React from 'react';

// Reusable SVG for LinkedIn Button
const LinkedInIcon = () => (
  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path>
  </svg>
);

const AdvisorCard = ({ name, role, desc, tags, image, linkedin }) => {
  return (
    <article className="relative mx-auto w-full overflow-hidden rounded-[30px] border border-fuchsia-200/60 bg-white/80 p-6 shadow-[0_20px_45px_rgba(79,70,229,0.08)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_35px_60px_rgba(79,70,229,0.18)]">
      
      {/* Hover Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 via-transparent to-indigo-500/10 opacity-0 transition group-hover:opacity-100"></div>
      
      {/* Header: Image & Name */}
      <div className="relative flex items-start gap-4">
        {/* Profile Image */}
        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 p-0.5 shadow-lg ring-4 ring-white/60 flex-shrink-0">
          <div className="h-full w-full rounded-2xl overflow-hidden bg-slate-100">
            <img 
              alt={name} 
              loading="lazy" 
              className="h-full w-full object-cover" 
              src={image} 
            />
          </div>
        </div>
        
        {/* Name & Role */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 leading-tight">{name}</h3>
          {role && <p className="text-sm font-medium text-fuchsia-700 mt-0.5">{role}</p>}
        </div>
      </div>

      {/* Description */}
      <p className="relative mt-4 text-sm text-gray-600 leading-relaxed">
        {desc}
      </p>

      {/* Tags */}
      <div className="relative mt-4 flex flex-wrap gap-2 h-6">
        {tags && tags.map((tag, idx) => (
          <span key={idx} className="inline-flex items-center gap-1 rounded-full bg-fuchsia-50 px-3 py-1 text-xs font-semibold text-fuchsia-700">
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="relative mt-6 flex justify-between items-center border-t border-fuchsia-100/60 pt-4">
        <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-gray-400">
          Strategic Lead
        </span>
        <a 
          href={linkedin} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="inline-flex items-center gap-2 rounded-full border border-indigo-100 px-3 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 transition-colors"
        >
          <LinkedInIcon />
          LinkedIn
        </a>
      </div>

    </article>
  );
};

const Advisors = () => {
  const advisorsData = [
    {
      name: "Nomaan Abdul Majeed",
      role: "CMO International",
      desc: "Guides international outreach, enterprise partnerships, and executive relationships.",
      image: "https://randomuser.me/api/portraits/men/32.jpg", // Placeholder
      tags: ["✦ CMO International"],
      linkedin: "https://www.linkedin.com/in/nomaan-abdul-majeed-7051645"
    },
    {
      name: "Gaddam Mallesham",
      role: "", // No role in HTML screenshot
      desc: "Guides international outreach, enterprise partnerships, and executive relationships.",
      image: "https://randomuser.me/api/portraits/men/45.jpg", // Placeholder
      tags: [],
      linkedin: "https://www.linkedin.com/in/gaddam-mallesham-ba760117a"
    },
    {
      name: "Dr. Srinivas Kaveti",
      role: "", 
      desc: "Guides international outreach, enterprise partnerships, and executive relationships.",
      image: "https://randomuser.me/api/portraits/men/64.jpg", // Placeholder
      tags: [],
      linkedin: "https://www.linkedin.com/in/dr-srinivas-kaveti"
    },
    {
      name: "Ganesh Rayala",
      role: "", 
      desc: "Guides international outreach, enterprise partnerships, and executive relationships.",
      image: "https://randomuser.me/api/portraits/men/86.jpg", // Placeholder
      tags: [],
      linkedin: "https://www.linkedin.com/in/ganesh-rayala-4ab96a7"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 space-y-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <p className="inline-flex items-center rounded-full border border-fuchsia-200/60 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-fuchsia-700">
            Senior advisors
          </p>
        </div>

        {/* Grid Layout */}
        <div className="flex flex-col items-center gap-6">
          <div className="grid w-full max-w-5xl gap-6 md:grid-cols-2">
            {advisorsData.map((advisor, index) => (
              <AdvisorCard key={index} {...advisor} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Advisors;