import React, { useState, useEffect } from 'react';
import { ArrowRight, MessageSquare, Gift } from 'lucide-react';

const roles = [
  'Full-Stack Developer',
  'IIT Guwahati Student',
  'Founder @ GiftAlchemy',
  'MERN Stack Architect',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentRole, setCurrentRole] = useState(roles[0]);
  const [fade, setFade] = useState(true);
  const [greeting, setGreeting] = useState('Hi');

  // Dynamic system stats state
  const [stats, setStats] = useState({ pageViews: 0, messagesCount: 0, projectsCount: 4 });
  const [loadingStats, setLoadingStats] = useState(true);

  // Time-based interactive greeting
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  // Fetch dynamic stats from database
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const apiBase = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';
        const response = await fetch(`${apiBase}/api/stats`);
        if (response.ok) {
          const data = await response.json();
          setStats({
            pageViews: data.pageViews || 0,
            messagesCount: data.messagesCount || 0,
            projectsCount: 4, // 3 featured + 1 normal
          });
        }
      } catch (err) {
        console.log('Error loading portfolio stats:', err);
      } finally {
        setLoadingStats(false);
      }
    };

    fetchStats();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setRoleIndex((prev) => {
          const next = (prev + 1) % roles.length;
          setCurrentRole(roles[next]);
          return next;
        });
        setFade(true);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleScrollTo = (e, selector) => {
    e.preventDefault();
    const target = document.querySelector(selector);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-32 pb-24 overflow-hidden bg-slate-950"
    >
      {/* Floating Ambient Background Orbs */}
      <div className="absolute top-[15%] left-[5%] w-96 h-96 rounded-full bg-blue-900/10 blur-[130px] pointer-events-none animate-float-1" />
      <div className="absolute bottom-[15%] right-[5%] w-[450px] h-[450px] rounded-full bg-cyan-900/10 blur-[150px] pointer-events-none animate-float-2" />
      <div className="absolute top-[40%] left-[45%] w-80 h-80 rounded-full bg-teal-950/10 blur-[110px] pointer-events-none animate-float-3" />

      {/* Hero Content Wrapper */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 text-center z-10 flex flex-col items-center w-full">
        {/* Eyebrow status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-800 bg-slate-900/40 text-xs font-bold uppercase tracking-wider text-slate-300 mb-10 backdrop-blur-md">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
          Open to freelance &amp; business collaborations
        </div>

        {/* Heading with time-based dynamic greeting */}
        <h1 className="font-heading font-black text-6xl md:text-8xl lg:text-9xl text-white tracking-tight leading-none mb-8">
          {greeting}, I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-450 via-cyan-400 to-teal-400">Akash</span>
        </h1>

        {/* Subtitle / Role Switcher */}
        <div className="min-h-[56px] py-1 mb-8 flex items-center justify-center">
          <p
            className={`font-heading text-xl md:text-3xl font-extrabold tracking-normal text-slate-400 transition-all duration-300 ${
              fade ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
            }`}
          >
            {currentRole}
          </p>
        </div>

        {/* Short bio pitch */}
        <p className="font-sans text-base md:text-xl text-slate-405 max-w-3xl mb-8 leading-relaxed font-light">
          Chemical Engineering undergrad at <span className="text-slate-100 font-semibold">IIT Guwahati</span>. 
          I construct high-performance web systems and run <span className="text-cyan-400 font-semibold">GiftAlchemy</span>, a custom surprise experience business.
        </p>

        {/* Symmetrical Dynamic Stats Bar - Removed border override */}
        <div className="w-full max-w-2xl grid grid-cols-3 gap-6 py-6 px-8 rounded-2xl glass-card mb-12 text-center items-center">
          <div>
            <span className="block text-2xl md:text-3xl font-black text-cyan-400 font-heading tracking-tight leading-none mb-1">
              {loadingStats ? (
                <span className="inline-block w-8 h-6 bg-slate-900 rounded animate-pulse" />
              ) : (
                stats.pageViews
              )}
            </span>
            <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-widest font-mono">Views</span>
          </div>
          <div className="border-x border-slate-900/80">
            <span className="block text-2xl md:text-3xl font-black text-cyan-400 font-heading tracking-tight leading-none mb-1">
              {loadingStats ? (
                <span className="inline-block w-8 h-6 bg-slate-900 rounded animate-pulse" />
              ) : (
                stats.messagesCount
              )}
            </span>
            <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-widest font-mono">Inquiries</span>
          </div>
          <div>
            <span className="block text-2xl md:text-3xl font-black text-cyan-400 font-heading tracking-tight leading-none mb-1">
              {stats.projectsCount}
            </span>
            <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-widest font-mono">Projects</span>
          </div>
        </div>

        {/* Call to actions */}
        <div className="flex flex-col sm:flex-row items-center gap-5 w-full justify-center">
          <a
            href="#projects"
            onClick={(e) => handleScrollTo(e, '#projects')}
            className="w-full sm:w-auto px-10 py-5 rounded-2xl font-bold text-white bg-blue-600 hover:bg-blue-550 transition-all shadow-[0_0_35px_rgba(59,130,246,0.3)] hover:shadow-[0_0_50px_rgba(59,130,246,0.4)] flex items-center justify-center gap-2.5 group cursor-pointer text-base uppercase tracking-wider"
          >
            Explore Projects
            <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform" />
          </a>
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, '#contact')}
            className="w-full sm:w-auto px-10 py-5 rounded-2xl font-bold text-zinc-200 hover:text-white border border-slate-800 bg-slate-900/50 hover:bg-slate-850 hover:border-slate-700 transition-all backdrop-blur-md flex items-center justify-center gap-2.5 cursor-pointer text-base uppercase tracking-wider"
          >
            <MessageSquare size={20} />
            Get In Touch
          </a>
        </div>

        {/* Featured Business Quick Link - Removed border override */}
        <div className="mt-20 p-5 rounded-2xl glass-card flex items-center gap-4 hover:border-cyan-600/30 max-w-xl w-full transition-all duration-300 group">
          <div className="w-12 h-12 rounded-xl bg-cyan-600/10 text-cyan-500 border border-cyan-600/20 flex items-center justify-center shrink-0">
            <Gift size={24} className="group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-left">
            <span className="block text-[10px] font-bold tracking-widest text-cyan-500 uppercase font-mono">My Side Venture</span>
            <a
              href="https://giftalchemy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-bold text-white hover:underline flex items-center gap-1.5 mt-0.5"
            >
              GiftAlchemy Surprise Boxes
              <ArrowRight size={14} className="text-slate-500 inline" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
