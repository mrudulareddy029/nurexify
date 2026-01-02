import React from 'react';
import { Linkedin } from 'lucide-react';

// --- Icons ---
const AmazonLogo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-4 h-4">
    <path fill="#FFB300" d="M39.6,39c-4.2,3.1-10.5,5-15.6,5c-7.3,0-13.8-2.9-18.8-7.4c-0.4-0.4,0-0.8,0.4-0.6c5.4,3.1,11.5,4.9,18.3,4.9c4.6,0,10.4-1,15.1-3C39.7,37.7,40.3,38.5,39.6,39z M41.1,36.9c-0.5-0.7-3.5-0.3-4.8-0.2c-0.4,0-0.5-0.3-0.1-0.6c2.3-1.7,6.2-1.2,6.6-0.6c0.4,0.6-0.1,4.5-2.3,6.3c-0.3,0.3-0.7,0.1-0.5-0.2C40.5,40.4,41.6,37.6,41.1,36.9z"></path>
    <path fill="#37474F" d="M36.9,29.8c-1-1.3-2-2.4-2-4.9v-8.3c0-3.5,0-6.6-2.5-9c-2-1.9-5.3-2.6-7.9-2.6C19,5,14.2,7.2,13,13.4c-0.1,0.7,0.4,1,0.8,1.1l5.1,0.6c0.5,0,0.8-0.5,0.9-1c0.4-2.1,2.1-3.1,4.1-3.1c1.1,0,3.2,0.6,3.2,3v3c-3.2,0-6.6,0-9.4,1.2c-3.3,1.4-5.6,4.3-5.6,8.6c0,5.5,3.4,8.2,7.8,8.2c3.7,0,5.9-0.9,8.8-3.8c0.9,1.4,1.3,2.2,3,3.7c0.4,0.2,0.9,0.2,1.2-0.1l0,0c1-0.9,2.9-2.6,4-3.5C37.4,30.9,37.3,30.3,36.9,29.8z M27,22.1L27,22.1c0,2-0.1,6.9-5,6.9c-3,0-3-3-3-3c0-4.5,4.2-5,8-5V22.1z"></path>
  </svg>
);

const GoogleLogo = () => (
  <svg viewBox="0 0 533.5 544.3" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4">
    <path fill="#4285F4" d="M533.5 278.4c0-18.6-1.5-37.4-4.6-55.5H272.1v105h147.3c-6.3 34.1-25.5 62.9-54.6 82.1v68h88.4c51.8-47.7 80.3-118.1 80.3-199.6z"></path>
    <path fill="#34A853" d="M272.1 544.3c73.6 0 135.5-24.4 180.6-66.5l-88.4-68c-24.6 16.5-56.3 26-92.2 26-70.9 0-131-47.9-152.4-112.1H30v70.6c45.6 90.5 140.4 149.9 242.1 149.9z"></path>
    <path fill="#FBBC05" d="M119.7 323.7c-10.5-31.5-10.5-65.4 0-96.9V156.2H30c-42.5 84.9-42.5 185.3 0 270.2l89.7-68.7z"></path>
    <path fill="#EA4335" d="M272.1 107.7c39.9-.6 78.3 13.9 107.5 40.8l80.5-80.5C411.8 24.5 343.3-1.6 272.1 0 170.4 0 75.6 59.4 30 149.9l89.7 70.6c21.4-64.2 81.5-112.1 152.4-112.8z"></path>
  </svg>
);

// --- Card Component ---
const MemberCard = ({ member }) => {
  const isDetailed = member.type === 'mentor';

  return (
    <article className="rounded-3xl border border-white/60 bg-white/90 p-6 shadow-xl backdrop-blur-sm transition hover:-translate-y-1 w-full flex flex-col h-full">
      {/* Header: Image & Name */}
      <div className="flex items-center gap-4">
        <div className="relative h-20 w-20 flex-shrink-0">
          <div className="h-full w-full rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-0.5">
            <div className="h-full w-full rounded-2xl overflow-hidden bg-slate-100">
              <img 
                alt={member.name} 
                className="h-full w-full object-cover" 
                src={member.image} 
              />
            </div>
          </div>
          {/* Company Logo Badge (Only for mentors) */}
          {isDetailed && member.companyLogo && (
            <div className="absolute -bottom-1 -right-1 rounded-full bg-white p-1 shadow-lg">
               <div className="w-5 h-5 flex items-center justify-center">
                  {member.companyLogo}
               </div>
            </div>
          )}
        </div>
        
        <div>
          <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
          {isDetailed ? (
            <>
              <p className="text-sm font-semibold text-blue-600">{member.role} • {member.exp}</p>
              <p className="text-xs text-gray-500">{member.location}</p>
            </>
          ) : (
            <p className="text-sm font-semibold text-blue-600"></p>
          )}
        </div>
      </div>

      {/* Detailed Info (Only for mentors) */}
      {isDetailed && (
        <>
          <p className="mt-4 text-sm text-gray-700 font-medium">{member.specialty}</p>
          <p className="mt-2 text-xs text-gray-500">{member.desc}</p>
          
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1 text-xs font-semibold text-indigo-700">
              {member.companyLogo}
              {member.companyName}
            </span>
          </div>
        </>
      )}

      {/* Footer: Stats & LinkedIn */}
      <div className="mt-6 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.28em] text-gray-400 pt-4 border-t border-transparent flex-1 items-end">
        <span>
            {isDetailed ? `⭐ ${member.rating} • ${member.mentees} mentees` : "Team Member"}
        </span>
        <a 
            href={member.linkedin} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-600 to-blue-700 px-3 py-1.5 text-white hover:from-blue-700 hover:to-blue-800 transition-all" 
            title="View LinkedIn Profile"
        >
            <Linkedin className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
};

const CoreTeam = () => {
  // --- Data ---
  const teamData = [
    // --- 1. MENTORS (Top Row) ---
    {
      type: 'mentor',
      name: "Yamini Bandi",
      role: "SDE-2 & ML Engineer",
      exp: "5 years",
      location: "Hyderabad, India",
      specialty: "ML Engineer",
      desc: "Developed ML models handling 1B+ daily predictions at Amazon",
      companyName: "Amazon",
      companyLogo: <AmazonLogo />,
      rating: "4.8",
      mentees: "980+",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
      linkedin: "#"
    },
    {
      type: 'mentor',
      name: "Divyansh Dubey",
      role: "Gen AI Expert",
      exp: "7 years",
      location: "Bengaluru, India",
      specialty: "Prompt & GenAI Expert",
      desc: "Created viral GenAI applications with 5M+ users at Google",
      companyName: "Google",
      companyLogo: <GoogleLogo />,
      rating: "4.7",
      mentees: "850+",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
      linkedin: "#"
    },
    {
      type: 'mentor',
      name: "Abirami Sukumari",
      role: "Staff Developer Advocate",
      exp: "20 years",
      location: "Bengaluru, India",
      specialty: "Cloud AI and Databases",
      desc: "22 years of experience with Fortune 500 companies",
      companyName: "Google",
      companyLogo: <GoogleLogo />,
      rating: "4.9",
      mentees: "5000+",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
      linkedin: "#"
    },

    // --- 2. MEMBERS (Grid) ---
    { type: 'member', name: "Raghav Nakra", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80", linkedin: "#" },
    { type: 'member', name: "Mahesh Yerra", image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80", linkedin: "#" },
    { type: 'member', name: "Shivam Jindal", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80", linkedin: "#" },
    { type: 'member', name: "Ananth Kumar Vasamsetti", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80", linkedin: "#" },
    { type: 'member', name: "Rahul Mohan", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80", linkedin: "#" },
    { type: 'member', name: "Sourov Roy", image: "https://images.unsplash.com/photo-1463453091185-61582044d556?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80", linkedin: "#" },
    { type: 'member', name: "Shreyansh Sinha", image: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80", linkedin: "#" },
    { type: 'member', name: "Vivek Ananth", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80", linkedin: "#" },
    { type: 'member', name: "Shahar Banu", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80", linkedin: "#" },
    { type: 'member', name: "Ajeya B Jois", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80", linkedin: "#" },
    { type: 'member', name: "Yash Mittal", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80", linkedin: "#" },
  ];

  // Logic to separate the last two items for centering
  const mainGridMembers = teamData.slice(0, 12); 
  const centeredMembers = teamData.slice(12);

  return (
    <section className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <p className="inline-flex items-center rounded-full border border-blue-200/40 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-blue-600 shadow-sm">
            Meet our core members
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900">
            Hands-on leaders mentoring every cohort
          </h2>
          <p className="text-base text-gray-600 max-w-3xl mx-auto">
            Industry practitioners from Microsoft, Google, and Amazon who design and deliver our flagship experiences.
          </p>
        </div>

        {/* 1. Main Grid (3 columns) */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mainGridMembers.map((member, index) => (
            <MemberCard key={index} member={member} />
          ))}
        </div>

        {/* 2. Centered Last Row (Flexbox) */}
        <div className="flex flex-col md:flex-row justify-center gap-6">
          {centeredMembers.map((member, index) => (
            <div key={index} className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
               <MemberCard member={member} />
            </div>
          ))}
        </div>

        {/* 3. Combined Stats Box */}
        <div className="text-center bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mx-auto max-w-4xl shadow-sm border border-blue-100/50">
            <p className="text-sm text-gray-600 mb-2">
                <strong>Combined Experience:</strong> 40+ years at top tech companies
            </p>
            <p className="text-sm text-gray-600">
                <strong>Students Mentored:</strong> 8,000+ professionals trained • <strong>Team Members:</strong> 11 strategists and champions
            </p>
        </div>

        {/* 4. Training Impact Card (New Section) */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-10 text-white relative overflow-hidden">
          <div className="relative z-10">
            {/* Impact Header */}
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-black mb-3">Our Training Impact</h3>
              <p className="text-base text-blue-100">Results that demonstrate our commitment to excellence</p>
            </div>
            {/* Impact Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Stat 1 */}
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                  </svg>
                </div>
                <div className="text-2xl md:text-3xl font-black mb-2">100+</div>
                <div className="text-blue-100 font-semibold text-sm">Certified Trainers</div>
              </div>
              {/* Stat 2 */}
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
                  </svg>
                </div>
                <div className="text-2xl md:text-3xl font-black mb-2">1,000+</div>
                <div className="text-blue-100 font-semibold text-sm">Average Students per Trainer</div>
              </div>
              {/* Stat 3 */}
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.518 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                  </svg>
                </div>
                <div className="text-2xl md:text-3xl font-black mb-2">95%</div>
                <div className="text-blue-100 font-semibold text-sm">Student Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default CoreTeam;