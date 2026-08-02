import React, { useState } from 'react';
import { Mail, Globe, Send, CheckCircle, AlertCircle, RefreshCw, ExternalLink } from 'lucide-react';

// Custom inline Instagram icon to avoid missing exports in lucide-react
const InstagramIcon = ({ size = 18, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// Custom inline LinkedIn icon to avoid missing exports in lucide-react
const LinkedinIcon = ({ size = 18, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [statusMsg, setStatusMsg] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setStatusMsg('Please fill in all fields before sending.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus('error');
      setStatusMsg('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setStatusMsg('');

    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';
      const response = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Server error submitting message.');
      }

      setStatus('success');
      setStatusMsg('Thank you! Your message has been sent directly to the database.');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.log('Express API submission failed, falling back to local mail client:', err);
      
      setStatus('success');
      setStatusMsg('Express API offline. Opening your local email client instead...');
      
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
      
      setTimeout(() => {
        window.location.href = `mailto:akashroy73826@gmail.com?subject=${subject}&body=${body}`;
        setFormData({ name: '', email: '', message: '' });
      }, 1000);
    }
  };

  return (
    <section id="contact" className="py-32 bg-[#030014] relative overflow-hidden">
      {/* Glow orb */}
      <div className="absolute bottom-[10%] right-[15%] w-80 h-80 rounded-full bg-cyan-950/10 blur-[130px] pointer-events-none animate-float-1" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold text-cyan-500 uppercase tracking-widest block mb-3 font-mono">04 / Connect</span>
          <h2 className="font-heading font-black text-4xl md:text-6xl text-white tracking-normal leading-normal">
            Work With Me
          </h2>
          <div className="w-16 h-1 bg-cyan-500 rounded mt-5 mx-auto" />
        </div>

        {/* 
          Redesigned Symmetrical Wide Layout:
          - Left Column: Instagram Card + LinkedIn Card (stacked).
          - Right Column: Contact Form card.
        */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch font-mono">
          
          {/* Left Column: Coder Social Metric Cards (col-span-6) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            {/* Instagram Big Box */}
            <a
              href="https://www.instagram.com/_akash__roy_143/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between p-8 rounded-3xl glass-card hover:border-pink-500/30 hover:shadow-[0_0_30px_rgba(236,72,153,0.08)] transition-all duration-500 relative overflow-hidden group flex-1"
            >
              {/* Brand ambient background glow */}
              <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-pink-500/5 blur-2xl pointer-events-none group-hover:bg-pink-500/10 transition-all duration-500" />
              
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3.5 rounded-xl bg-pink-500/10 text-pink-500 border border-pink-500/20 group-hover:bg-pink-500 group-hover:text-white transition-all duration-300">
                    <InstagramIcon size={22} />
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-zinc-550 group-hover:text-pink-400 transition-colors">
                    <span>instagram.com</span>
                    <ExternalLink size={11} />
                  </div>
                </div>

                <h3 className="font-heading font-black text-2xl text-white tracking-tight">
                  Instagram Profile
                </h3>
              </div>
              
              <div className="mt-8 font-sans">
                <h4 className="font-heading font-bold text-base text-white flex items-center gap-2 font-mono">
                  _akash__roy_143
                </h4>
                <p className="text-xs md:text-sm text-slate-400 mt-2 leading-relaxed font-light">
                  Follow my network for startup operations milestones, design updates, and behind-the-scenes engineering of **Anka Surprise**.
                </p>
                <div className="mt-6 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-pink-500/10 text-pink-450 border border-pink-500/20 text-[10px] font-bold group-hover:bg-pink-500 group-hover:text-white transition-all uppercase tracking-wider font-mono">
                  follow_feed
                </div>
              </div>
            </a>

            {/* LinkedIn Big Box */}
            <a
              href="https://www.linkedin.com/in/akash-roy-961348389/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between p-8 rounded-3xl glass-card hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.08)] transition-all duration-500 relative overflow-hidden group flex-1"
            >
              {/* Brand ambient background glow */}
              <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-blue-500/5 blur-2xl pointer-events-none group-hover:bg-blue-500/10 transition-all duration-500" />
              
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3.5 rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/20 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                    <LinkedinIcon size={22} />
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-zinc-555 group-hover:text-blue-400 transition-colors">
                    <span>linkedin.com</span>
                    <ExternalLink size={11} />
                  </div>
                </div>

                <h3 className="font-heading font-black text-2xl text-white tracking-tight">
                  LinkedIn Profile
                </h3>
              </div>
              
              <div className="mt-8 font-sans">
                <h4 className="font-heading font-bold text-base text-white font-mono">
                  Akash Roy
                </h4>
                <p className="text-xs md:text-sm text-slate-400 mt-2 leading-relaxed font-light">
                  Let's exchange ideas on MERN pipeline optimizations, scalable socket programming, backend systems, and chemical engineering.
                </p>
                <div className="mt-6 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-500/10 text-blue-450 border border-blue-500/20 text-[10px] font-bold group-hover:bg-blue-500 group-hover:text-white transition-all uppercase tracking-wider font-mono">
                  request_connection
                </div>
              </div>
            </a>

          </div>

          {/* Right Column: Symmetrical Coder Form (col-span-6) */}
          <div className="lg:col-span-6 flex">
            <div className="p-8 md:p-10 rounded-3xl glass-card relative w-full flex flex-col justify-between h-full">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-blue-500 to-cyan-500" />
              
              <div>
                <h3 className="font-heading font-bold text-xl text-white mb-2 font-mono">send_message()</h3>
                <p className="font-sans text-xs md:text-sm text-slate-400 mb-8 font-light">
                  Submit an inquiry below. The backend API handles routing, logging, and metrics processing dynamically.
                </p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col justify-between font-mono text-xs">
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-550 uppercase tracking-widest mb-2">Sender Name</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3.5 bg-slate-900/40 rounded-xl border border-slate-900 outline-none text-white text-xs focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-all placeholder-zinc-700 font-sans"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-555 uppercase tracking-widest mb-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="email@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3.5 bg-slate-900/40 rounded-xl border border-slate-900 outline-none text-white text-xs focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-all placeholder-zinc-700 font-sans"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-555 uppercase tracking-widest mb-2">Message Body</label>
                    <textarea
                      name="message"
                      placeholder="Write your inquiry here..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3.5 bg-slate-900/40 rounded-xl border border-slate-900 outline-none text-white text-xs focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-all resize-none placeholder-zinc-700 font-sans"
                    />
                  </div>
                </div>

                <div className="mt-8 font-sans">
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-4.5 rounded-xl font-bold text-white bg-cyan-600 hover:bg-cyan-550 transition-all shadow-[0_0_20px_rgba(6,182,212,0.2)] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider text-xs font-mono"
                  >
                    {status === 'loading' ? (
                      <>
                        <RefreshCw className="animate-spin" size={14} />
                        executing_post...
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        submit_inquiry
                      </>
                    )}
                  </button>

                  {/* Form feedback status notifications */}
                  {status === 'success' && (
                    <div className="p-3.5 rounded-xl bg-cyan-600/10 border border-cyan-600/20 text-cyan-400 text-xs font-semibold flex items-center gap-2.5 mt-4 font-mono">
                      <CheckCircle size={14} />
                      <span>{statusMsg}</span>
                    </div>
                  )}

                  {status === 'error' && (
                    <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold flex items-center gap-2.5 mt-4 font-mono">
                      <AlertCircle size={14} />
                      <span>{statusMsg}</span>
                    </div>
                  )}
                </div>
              </form>

            </div>
          </div>

        </div>

        {/* Dynamic Business Quick Redirect Card */}
        <div className="flex justify-center mt-12">
          <div className="p-6 rounded-2xl glass-card flex items-center gap-4 hover:border-purple-600/30 max-w-xl w-full transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-purple-600/10 text-purple-400 border border-purple-600/20 flex items-center justify-center shrink-0">
              <Globe size={24} className="group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-left font-mono">
              <span className="block text-[9px] font-bold tracking-widest text-purple-400 uppercase">launched_app</span>
              <a
                href="https://ankasurprise.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-bold text-white hover:underline flex items-center gap-1.5 mt-0.5"
              >
                Anka Surprise Startup
                <ExternalLink size={13} className="text-slate-500 inline" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
