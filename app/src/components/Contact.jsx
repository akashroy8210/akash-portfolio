import React, { useState } from 'react';
import { Mail, Gift, Send, CheckCircle, AlertCircle, RefreshCw, ExternalLink } from 'lucide-react';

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
    <section id="contact" className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Glow orb */}
      <div className="absolute bottom-[10%] right-[15%] w-80 h-80 rounded-full bg-cyan-950/10 blur-[130px] pointer-events-none animate-float-1" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold text-cyan-500 uppercase tracking-widest block mb-3 font-mono">04 / Contact</span>
          <h2 className="font-heading font-black text-4xl md:text-6xl text-white tracking-normal leading-normal">
            Work With Me
          </h2>
          <div className="w-16 h-1 bg-cyan-500 rounded mt-5 mx-auto" />
        </div>

        {/* 
          Redesigned Symmetrical Wide Layout:
          - Left Column: Instagram Card + LinkedIn Card (stacked).
          - Right Column: Contact Form card (equal height, stretching to align top and bottom).
        */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Big Social Metric Cards (col-span-6) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            {/* Instagram Big Box */}
            <a
              href="https://www.instagram.com/_akash__roy_143/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between p-10 rounded-3xl glass-card hover:border-pink-500/30 hover:shadow-[0_0_30px_rgba(236,72,153,0.08)] transition-all duration-500 relative overflow-hidden group flex-1"
            >
              {/* Brand ambient background glow */}
              <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-pink-500/5 blur-2xl pointer-events-none group-hover:bg-pink-500/10 transition-all duration-500" />
              
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3.5 rounded-xl bg-pink-500/10 text-pink-555 border border-pink-500/20 group-hover:bg-pink-500 group-hover:text-white transition-all duration-300">
                    <InstagramIcon size={24} />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-zinc-550 group-hover:text-pink-400 transition-colors font-mono">
                    <span>instagram.com</span>
                    <ExternalLink size={12} />
                  </div>
                </div>

                <h3 className="font-heading font-black text-3xl text-white tracking-tight">
                  Instagram Profile
                </h3>
              </div>
              
              <div className="mt-8">
                <h4 className="font-heading font-bold text-lg text-white flex items-center gap-2">
                  _akash__roy_143
                </h4>
                <p className="font-sans text-sm text-slate-400 mt-2 leading-relaxed font-light">
                  Join my network of creative design updates, custom box experience showcases, and startup milestones.
                </p>
                <div className="mt-6 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20 text-xs font-bold group-hover:bg-pink-500 group-hover:text-white transition-all uppercase tracking-wider">
                  Follow Profile
                </div>
              </div>
            </a>

            {/* LinkedIn Big Box */}
            <a
              href="https://www.linkedin.com/in/akash-roy-961348389/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between p-10 rounded-3xl glass-card hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.08)] transition-all duration-500 relative overflow-hidden group flex-1"
            >
              {/* Brand ambient background glow */}
              <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-blue-500/5 blur-2xl pointer-events-none group-hover:bg-blue-500/10 transition-all duration-500" />
              
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3.5 rounded-xl bg-blue-500/10 text-blue-455 border border-blue-500/20 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                    <LinkedinIcon size={24} />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-zinc-555 group-hover:text-blue-400 transition-colors font-mono">
                    <span>linkedin.com</span>
                    <ExternalLink size={12} />
                  </div>
                </div>

                <h3 className="font-heading font-black text-3xl text-white tracking-tight">
                  LinkedIn Profile
                </h3>
              </div>
              
              <div className="mt-8">
                <h4 className="font-heading font-bold text-lg text-white">
                  Akash Roy
                </h4>
                <p className="font-sans text-sm text-slate-400 mt-2 leading-relaxed font-light">
                  Let's exchange ideas on backend system optimizations, full-stack pipelines, engineering paradigms, and algorithmic optimizations.
                </p>
                <div className="mt-6 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-bold group-hover:bg-blue-500 group-hover:text-white transition-all uppercase tracking-wider">
                  Connect on LinkedIn
                </div>
              </div>
            </a>

          </div>

          {/* Right Column: Symmetrical Form (col-span-6) */}
          <div className="lg:col-span-6 flex">
            <div className="p-10 md:p-12 rounded-3xl glass-card relative w-full flex flex-col justify-between h-full">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-blue-500 to-cyan-500" />
              
              <div>
                <h3 className="font-heading font-bold text-2xl text-white mb-2">Send an Inquiry</h3>
                <p className="font-sans text-sm text-slate-400 mb-8 font-light">
                  Fill out the form below and I will respond to your email within 24 hours.
                </p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col justify-between">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[11px] font-bold text-zinc-550 uppercase tracking-widest mb-2.5 font-mono">Name</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3.5 bg-slate-900/50 rounded-xl border border-slate-800 outline-none text-white text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-all placeholder-zinc-650"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-zinc-555 uppercase tracking-widest mb-2.5 font-mono">Email</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="email@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3.5 bg-slate-900/50 rounded-xl border border-slate-800 outline-none text-white text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-all placeholder-zinc-650"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-555 uppercase tracking-widest mb-2.5 font-mono">Message</label>
                    <textarea
                      name="message"
                      placeholder="Tell me about your project..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3.5 bg-slate-900/50 rounded-xl border border-slate-800 outline-none text-white text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-all resize-none placeholder-zinc-650"
                    />
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-4.5 rounded-xl font-bold text-white bg-cyan-600 hover:bg-cyan-550 transition-all shadow-[0_0_30px_rgba(6,182,212,0.25)] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 cursor-pointer uppercase tracking-wider text-sm font-mono"
                  >
                    {status === 'loading' ? (
                      <>
                        <RefreshCw className="animate-spin" size={16} />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                    </>
                  )}
                </button>

                  {/* Form feedback status notifications */}
                  {status === 'success' && (
                    <div className="p-4 rounded-xl bg-cyan-600/10 border border-cyan-600/20 text-cyan-400 text-xs font-semibold flex items-center gap-2.5 mt-4">
                      <CheckCircle size={16} />
                      <span>{statusMsg}</span>
                    </div>
                  )}

                  {status === 'error' && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold flex items-center gap-2.5 mt-4">
                      <AlertCircle size={16} />
                      <span>{statusMsg}</span>
                    </div>
                  )}
                </div>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
