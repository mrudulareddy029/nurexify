import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lenis from "lenis";

// Components
import Loader from "./components/Loader";
import ChatBot from "./components/ChatBot";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Impact from "./components/Impact";
import Services from "./components/Services";
import News from "./components/News";
import Action from "./components/Action";
import SuccessStories from "./components/SuccessStories";
import Team from "./components/Team";
import Promoters from "./components/Promoters";
import Advisors from "./components/Advisors";
import CoreTeam from "./components/CoreTeam";
import Partners from "./components/Partners";
import Contact from "./components/Contact";
import Incubation from "./components/Incubation";
import Courses from "./components/Courses";
import Gallery from "./components/Gallery";
import BookSession from "./components/BookSession";
import Footer from "./components/Footer";

// Helper Component for Scroll Reveals
const SectionReveal = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-10%" }}
    transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
  >
    {children}
  </motion.div>
);

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => {
      clearTimeout(timer);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-white selection:bg-blue-500 selection:text-white">
      <AnimatePresence>
        {loading && <Loader key="loader" isLoading={loading} />}
      </AnimatePresence>

      <ChatBot />

      {/* --- FIXED NAVBAR CONTAINER --- */}
      {!loading && (
        <header className="fixed top-0 left-0 w-full z-[100] bg-white/80 backdrop-blur-md border-b border-gray-100">
          <Navbar />
        </header>
      )}

      <main 
        className={`relative min-h-screen transition-all duration-1000 ease-out ${
          loading ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        {/* Added pt-20 (Padding Top) so Hero content isn't hidden under the fixed navbar */}
        <div id="home" className="pt-20 md:pt-24">
          <Hero />
        </div>
        
        <div className="-mt-16 md:-mt-24 relative z-20 mb-10 px-4">
          <SectionReveal>
            <Impact />
          </SectionReveal>
        </div>

        <SectionReveal><Services /></SectionReveal>
        <SectionReveal><News /></SectionReveal>
        <SectionReveal><Action /></SectionReveal>
        <SectionReveal><SuccessStories /></SectionReveal>
        
        <SectionReveal><Team /></SectionReveal>
        <SectionReveal><Promoters /></SectionReveal>
        <SectionReveal><Advisors /></SectionReveal>
        <SectionReveal><CoreTeam /></SectionReveal>
        
        <SectionReveal><Partners /></SectionReveal>
        <SectionReveal><Contact /></SectionReveal>
        <SectionReveal><Incubation /></SectionReveal>
        <SectionReveal><Courses /></SectionReveal>
        <SectionReveal><Gallery /></SectionReveal>
        <SectionReveal><BookSession /></SectionReveal>

        <Footer />
      </main>
    </div>
  );
}

export default App;