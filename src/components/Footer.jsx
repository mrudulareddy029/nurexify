import React from 'react';
import { MapPin, Phone, Mail, Linkedin, Youtube, Instagram, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200/60 pt-16 pb-8 relative overflow-hidden">
      {/* Decorative Background Blurs */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Top Section: Logo & Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 border-b border-gray-100 pb-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <a href="/" className="inline-block">
              <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-poppins">
                AI Linc
              </span>
            </a>
            <p className="text-lg text-gray-600 leading-relaxed max-w-md font-light">
              Bridging the gap between AI talent and opportunity. We assess, elevate, and deploy professionals into high-impact AI roles.
            </p>
          </div>

          {/* Contact Column */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Get in Touch</h3>
            <div className="space-y-4">
              
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">India Office</p>
                  <p className="text-gray-600 text-sm mt-1">
                    8-2-418, Meenakshi House, Rd No 7, Banjara Hills, Hyderabad, 500034
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                  <Phone className="w-5 h-5" />
                </div>
                <a href="tel:+917868055111" className="text-gray-700 hover:text-blue-600 transition-colors">
                  +91 7868-055111
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                  <Mail className="w-5 h-5" />
                </div>
                <a href="mailto:contact@ailinc.com" className="text-gray-700 hover:text-blue-600 transition-colors">
                  contact@ailinc.com
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* Middle Section: Links & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          {/* Company Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Company</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-600 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Our Team</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Connect</h3>
            <div className="flex flex-col gap-3">
              <a href="#" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-50 text-gray-600 hover:text-blue-600 transition-all">
                <Linkedin className="w-5 h-5" />
                <span className="text-sm font-medium">LinkedIn</span>
              </a>
              <a href="#" className="flex items-center gap-3 p-2 rounded-lg hover:bg-red-50 text-gray-600 hover:text-red-600 transition-all">
                <Youtube className="w-5 h-5" />
                <span className="text-sm font-medium">YouTube</span>
              </a>
              <a href="#" className="flex items-center gap-3 p-2 rounded-lg hover:bg-pink-50 text-gray-600 hover:text-pink-600 transition-all">
                <Instagram className="w-5 h-5" />
                <span className="text-sm font-medium">Instagram</span>
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2 text-blue-600">
              <Mail className="w-5 h-5" />
              <span className="font-semibold">Newsletter</span>
            </div>
            <p className="text-sm text-gray-600">
              Get the latest AI insights, course updates, and industry news delivered to your inbox.
            </p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
              <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all transform hover:scale-105">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 AI LINC. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Refunds</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;