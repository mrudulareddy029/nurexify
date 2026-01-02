import React from 'react';
import { ArrowRight } from 'lucide-react';

const BookSession = () => {
  return (
    <section id="contact" className="relative py-24 bg-white overflow-hidden">
      
      {/* Background Pattern (Subtle Indigo) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%234f46e5' fillOpacity='1'%3E%3Cpath d='M0 38.59l2.83-2.83 1.41 1.41L1.41 40H0v-1.41zM0 1.4l2.83 2.83 1.41-1.41L1.41 0H0v1.41zM38.59 40l-2.83-2.83 1.41-1.41L40 38.59V40h-1.41zM40 1.41l-2.83 2.83-1.41-1.41L38.59 0H40v1.41zM20 18.6l2.83-2.83 1.41 1.41L21.41 20l2.83 2.83-1.41 1.41L20 21.41l-2.83 2.83-1.41-1.41L18.59 20l-2.83-2.83 1.41-1.41L20 18.59z'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Let's Build Your <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">AI-Ready Campus</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ready to transform your institution with cutting-edge AI education? Let's discuss how we can help you build the future of learning.
          </p>
        </div>

        {/* Card Section */}
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-8 sm:p-10 space-y-8">
            
            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900">Book a 1:1 Session</h3>
              <p className="text-gray-600 text-base md:text-lg">
                Meet with our team for a personalized walkthrough and roadmap tailored to your institution.
              </p>
              <p className="text-gray-600 text-sm md:text-base">
                Pick a time that works for you and we'll confirm instantly — no emails back and forth.
              </p>
            </div>

            <ul className="grid gap-4 md:grid-cols-3">
              <li className="p-4 rounded-xl bg-blue-50/60 border border-blue-100 text-sm font-medium text-blue-900 shadow-sm">
                Share your AI goals and current initiatives.
              </li>
              <li className="p-4 rounded-xl bg-blue-50/60 border border-blue-100 text-sm font-medium text-blue-900 shadow-sm">
                Explore proven playbooks from AI Linc partners.
              </li>
              <li className="p-4 rounded-xl bg-blue-50/60 border border-blue-100 text-sm font-medium text-blue-900 shadow-sm">
                Leave with a prioritized action plan for your campus.
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <a 
                href="https://calendly.com/hauntedutkarsh/new-meeting" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center justify-center px-6 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all duration-200 group"
              >
                <span>Book Your Slot</span>
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <p className="text-sm text-gray-500">
                You'll be redirected to Calendly to secure your slot.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default BookSession;