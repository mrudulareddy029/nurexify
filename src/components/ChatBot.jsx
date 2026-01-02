import React, { useState, useRef, useEffect } from 'react';

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: "Hi there! I’m the AI Linc assistant. How can I help you today? Ask about our programs, workshops, or anything else you need.",
      time: '03:55 AM'
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef(null);

  const suggestedQuestions = [
    "What services does AI Linc offer?",
    "How can we partner with AI Linc?",
    "Do you have pricing information?",
    "What workshops are upcoming?"
  ];

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSendMessage = (e) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const newMessage = {
      id: Date.now(),
      type: 'user',
      text: inputValue,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue("");

    // Simulate bot response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        type: 'bot',
        text: "Thanks for reaching out! Our team is currently offline, but we've recorded your query and will get back to you shortly.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end space-y-3 font-sans">
      
      {/* --- CHAT WINDOW (Conditionally Rendered) --- */}
      {isOpen && (
        <div className="w-[320px] sm:w-[380px] overflow-hidden rounded-3xl border border-white/40 bg-white/80 shadow-2xl backdrop-blur-xl animate-in slide-in-from-bottom-10 fade-in duration-300">
          
          {/* Header */}
          <div className="relative bg-gradient-to-r from-[#0f172a] via-[#172554] to-[#2563eb] px-5 py-5 text-white shadow-inner">
            {/* SVG Pattern Background */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'220\' height=\'220\' viewBox=\'0 0 220 220\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=%27none%27 stroke=%27rgba(255,255,255,0.05)%27 stroke-width=%270.6%27%3E%3Ccircle cx=%27110%27 cy=%27110%27 r=%27109%27/%3E%3Ccircle cx=%27110%27 cy=%27110%27 r=%2785%27/%3E%3Ccircle cx=%27110%27 cy=%27110%27 r=%2760%27/%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>
            
            <div className="relative flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-2xl shadow-lg backdrop-blur-sm">
                  🤖
                </div>
                <div>
                  <p className="text-lg font-semibold tracking-wide text-white">AI Linc Support Bot</p>
                  <p className="flex items-center space-x-2 text-[12px] font-semibold uppercase tracking-[0.4em] text-emerald-200">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300 shadow-[0_0_8px_2px_rgba(110,231,183,0.6)]"></span>
                    <span className="tracking-normal">Online • Ready to help</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => setIsOpen(false)}
                  type="button" 
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60" 
                  aria-label="Close chat"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="max-h-80 min-h-[300px] overflow-y-auto bg-gradient-to-b from-white via-white to-indigo-50/40 px-5 py-4 scrollbar-thin scrollbar-thumb-indigo-100 scrollbar-track-transparent">
            
            {/* Suggested Questions */}
            <div className="flex flex-wrap gap-2 mb-6">
              {suggestedQuestions.map((q, i) => (
                <button 
                  key={i}
                  onClick={() => setInputValue(q)}
                  type="button" 
                  className="rounded-full border border-indigo-200 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-600 shadow-sm transition hover:border-indigo-400 hover:bg-indigo-50 hover:scale-105 active:scale-95"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Message List */}
            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.type === 'bot' && (
                    <div className="mr-2 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-md flex-shrink-0">
                      <span className="text-xs font-semibold">AI</span>
                    </div>
                  )}
                  
                  <div className={`max-w-[80%] ${msg.type === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`relative rounded-2xl px-4 py-3 text-sm shadow-sm transition ${msg.type === 'user' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-none' : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'}`}>
                      <p className="leading-relaxed">{msg.text}</p>
                    </div>
                    <p className={`mt-1 text-[10px] uppercase tracking-wide text-gray-400 ${msg.type === 'user' ? 'text-right' : 'text-left'}`}>
                      {msg.type === 'bot' ? 'AI Linc' : 'You'} • {msg.time}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 bg-white/90 px-5 py-4">
            <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-gray-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              Our assistant is online and ready to help.
            </p>
            <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
              <input 
                placeholder="Ask about programs, pricing..." 
                className="flex-1 rounded-2xl border border-gray-200 px-4 py-2.5 text-sm shadow-inner focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200/60 transition-all bg-gray-50 focus:bg-white" 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button 
                type="submit" 
                disabled={!inputValue.trim()}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg transition-all hover:shadow-xl hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <svg className="h-5 w-5 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- LAUNCHER BUTTONS (Always Visible) --- */}
      {!isOpen && (
        <button 
          type="button" 
          onClick={() => setIsOpen(true)}
          className="flex max-w-xs cursor-pointer flex-col space-y-2 rounded-3xl border border-blue-100 bg-white/95 px-4 py-3 text-left shadow-2xl backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-[0_20px_35px_rgba(59,130,246,0.25)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 animate-bounce duration-[2000ms]"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-500">AI Linc Bot</span>
          <span className="text-sm font-semibold text-gray-900">Hi, need help? Click here to chat.</span>
        </button>
      )}

      <button 
        type="button" 
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 p-4 text-white shadow-2xl transition hover:shadow-[0_20px_45px_rgba(79,70,229,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 hover:scale-110 active:scale-95" 
        aria-label="Toggle AI assistant chat"
      >
        {isOpen ? (
          <svg className="h-7 w-7 transition-transform rotate-90 duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        ) : (
          <svg className="h-7 w-7 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M7 8h10M7 12h6m-1 8l-4-4H7a4 4 0 01-4-4V8a4 4 0 014-4h10a4 4 0 014 4v4a4 4 0 01-4 4h-1l-4 4z"></path>
          </svg>
        )}
      </button>
    </div>
  );
}