import { useEffect, useState } from "react";
import "../styles/loader.css";
import logo from "../assets/image.png";

export default function Loader({ isLoading }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Replicates the 'opacity: 1' and 'scale(0.9)' entrance from your HTML
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`loader-wrapper ${!isLoading ? "exit" : ""}`}>
      <div 
        className="loader-content" 
        style={{ 
          opacity: visible ? 1 : 0, 
          transform: visible ? "scale(1)" : "scale(0.9)" 
        }}
      >
        {/* === TOP ANIMATION BLOCK (Exactly from your HTML) === */}
        <div className="flex items-center space-x-3 mb-8">
          {/* Left Dots */}
          <div className="flex space-x-2">
            <div className="dot-static" />
            <div className="dot-static" />
            <div className="dot-static" />
          </div>

          {/* Central Rotating Dashed Orb */}
          <div className="relative rotate-container">
            <div className="w-12 h-12 rounded-full border-2 border-blue-600 border-dashed opacity-30">
              <div className="absolute inset-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 orb-inner-scale" />
            </div>
          </div>

          {/* Right Dots */}
          <div className="flex space-x-2">
            <div className="dot-static-purple" />
            <div className="dot-static-purple" />
            <div className="dot-static-purple" />
          </div>
        </div>

        {/* Branding Logo (Replaced text with your image.png) */}
        <div className="logo-container">
          <img
            src={logo}
            alt="Logo"
            className="loader-logo-img"
          />
        </div>

        {/* Initializing Text with Blinking Dots */}
        <div className="flex items-center space-x-1 mt-4">
          <span className="text-gray-600 text-lg">Initializing AI Linc</span>
          <div className="flex space-x-1">
            <span className="dot-blink">.</span>
            <span className="dot-blink delay-1">.</span>
            <span className="dot-blink delay-2">.</span>
          </div>
        </div>

        {/* Progress Bar (Full 100% look from your HTML) */}
        <div className="w-64 h-1 bg-gray-200 rounded-full mt-8 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-blue-600 to-purple-600 animate-fill-progress" />
        </div>
      </div>
    </div>
  );
}