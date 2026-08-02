import React, { useState, useEffect } from 'react';
import { ArrowRight, MessageSquare, Terminal, ShieldAlert, Sparkles, Code2, Play } from 'lucide-react';

const roles = [
  'Full-Stack Systems Engineer',
  'IIT Guwahati Tech Leader',
  'Founder @ Anka Surprise',
  'MERN Pipeline Architect',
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
    if (target) {
      const topOffset = target.offsetTop - 100;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-36 pb-24 overflow-hidden bg-[#030014]"
    >
      {/* Dynamic Background Glowing Orbs */}
      <div className="absolute top-[10%] left-[5%] w-96 h-96 rounded-full bg-cyan-900/10 blur-[130px] pointer-events-none animate-float-1" />
      <div className="absolute bottom-[10%] right-[5%] w-[450px] h-[450px] rounded-full bg-purple-900/10 blur-[150px] pointer-events-none animate-float-2" />
      
      {/* 2-Column Symmetrical Layout */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core pitch & Call-to-actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Status Eye-brow badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-xs font-mono font-bold tracking-wider text-cyan-400 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              akash@iitg:~# startup: active
            </div>

            {/* Main Header */}
            <h1 className="font-heading font-black text-5xl md:text-7xl lg:text-8xl text-white tracking-tight leading-[1.05] !mt-2">
              {greeting}, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 animate-shimmer bg-[length:200%_auto]">
                Akash Roy
              </span>
            </h1>

            {/* Dynamic Role Switcher */}
            <div className="h-8 flex items-center font-mono">
              <span className="text-cyan-500 mr-2 font-bold">&gt;</span>
              <p
                className={`text-sm md:text-lg font-bold tracking-wider text-slate-400 transition-all duration-300 ${
                  fade ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                }`}
              >
                {currentRole}
                <span className="animate-pulse ml-0.5">_</span>
              </p>
            </div>

            {/* Short Coder pitch */}
            <p className="font-sans text-sm md:text-base text-slate-400 max-w-2xl leading-relaxed font-light">
              Chemical Engineering undergraduate at <span className="text-slate-100 font-semibold">IIT Guwahati</span>. 
              I engineer low-latency, scalable web architectures and run <span className="text-purple-400 font-semibold">Anka Surprise</span> (custom booking and automated surprise experience delivery systems).
            </p>

            {/* Dynamic Stats Grid - Re-styled as Coder Metrics */}
            <div className="w-full max-w-xl grid grid-cols-3 gap-4 py-5 px-6 rounded-2xl glass-card text-center items-center font-mono">
              <div>
                <span className="block text-2xl font-black text-cyan-400 tracking-tight leading-none mb-1.5">
                  {loadingStats ? (
                    <span className="inline-block w-8 h-6 bg-slate-900 rounded animate-pulse" />
                  ) : (
                    stats.pageViews
                  )}
                </span>
                <span className="block text-[9px] text-slate-500 font-bold uppercase tracking-wider">visitor_views</span>
              </div>
              <div className="border-x border-slate-900">
                <span className="block text-2xl font-black text-purple-400 tracking-tight leading-none mb-1.5">
                  {loadingStats ? (
                    <span className="inline-block w-8 h-6 bg-slate-900 rounded animate-pulse" />
                  ) : (
                    stats.messagesCount
                  )}
                </span>
                <span className="block text-[9px] text-slate-500 font-bold uppercase tracking-wider">logged_inqs</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-emerald-450 tracking-tight leading-none mb-1.5">
                  {stats.projectsCount}
                </span>
                <span className="block text-[9px] text-slate-500 font-bold uppercase tracking-wider">dev_modules</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-2">
              <a
                href="#projects"
                onClick={(e) => handleScrollTo(e, '#projects')}
                className="w-full sm:w-auto px-8 py-4.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-550 hover:to-cyan-550 transition-all shadow-[0_0_25px_rgba(6,182,212,0.2)] flex items-center justify-center gap-2 group cursor-pointer"
              >
                <Code2 size={15} />
                Explore Projects
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, '#contact')}
                className="w-full sm:w-auto px-8 py-4.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider text-zinc-350 hover:text-white border border-slate-900 bg-slate-950/40 hover:bg-slate-900/60 transition-all backdrop-blur-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Terminal size={15} className="text-slate-500" />
                Contact Shell
              </a>
            </div>

          </div>

          {/* Right Column: Stylized Coder IDE Mock Window */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="w-full rounded-2xl glass-card overflow-hidden shadow-2xl border border-slate-900/60 font-mono text-xs select-none">
              
              {/* IDE Top Window Bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-900 bg-slate-900/20">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/60 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/60 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-green-500/60 inline-block" />
                </div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">akash_roy.json</div>
                <div className="w-10" />
              </div>

              {/* Mock Code Segment */}
              <div className="p-6 space-y-2 bg-[#040118]/50 leading-relaxed">
                <div>
                  <span className="text-purple-400">{"{"}</span>
                </div>
                
                <div className="pl-5">
                  <span className="text-cyan-400">"developer"</span>
                  <span className="text-slate-500">:</span> <span className="text-orange-300">"Akash Roy"</span>
                  <span className="text-slate-500">,</span>
                </div>

                <div className="pl-5">
                  <span className="text-cyan-400">"university"</span>
                  <span className="text-slate-500">:</span> <span className="text-orange-300">"IIT Guwahati"</span>
                  <span className="text-slate-500">,</span>
                </div>

                <div className="pl-5">
                  <span className="text-cyan-400">"startup"</span>
                  <span className="text-slate-500">:</span> <span className="text-purple-400">{"{"}</span>
                  <div className="pl-5">
                    <span className="text-cyan-400">"name"</span>
                    <span className="text-slate-500">:</span> <span className="text-orange-300">"Anka Surprise"</span>
                    <span className="text-slate-500">,</span>
                  </div>
                  <div className="pl-5">
                    <span className="text-cyan-400">"domain"</span>
                    <span className="text-slate-500">:</span> <span className="text-orange-300">"ankasurprise.in"</span>
                    <span className="text-slate-500">,</span>
                  </div>
                  <div className="pl-5">
                    <span className="text-cyan-400">"status"</span>
                    <span className="text-slate-500">:</span> <span className="text-emerald-400">"Live &amp; Booking"</span>
                  </div>
                  <span className="text-purple-400">{"}"}</span>
                  <span className="text-slate-500">,</span>
                </div>

                <div className="pl-5">
                  <span className="text-cyan-400">"core_stack"</span>
                  <span className="text-slate-500">:</span> <span className="text-slate-400">[</span>
                  <div className="pl-5">
                    <span className="text-orange-300">"React.js"</span>
                    <span className="text-slate-500">,</span> <span className="text-orange-300">"Node.js"</span>
                    <span className="text-slate-500">,</span> <span className="text-orange-300">"C++"</span>
                    <span className="text-slate-500">,</span> <span className="text-orange-300">"WebSockets"</span>
                  </div>
                  <span className="text-slate-400">]</span>
                  <span className="text-slate-500">,</span>
                </div>

                <div className="pl-5">
                  <span className="text-cyan-400">"active_roles"</span>
                  <span className="text-slate-500">:</span> <span className="text-slate-400">[</span>
                  <div className="pl-5">
                    <span className="text-orange-300">"Coding Club Deputy Coordinator"</span>
                    <span className="text-slate-500">,</span>
                  </div>
                  <div className="pl-5">
                    <span className="text-orange-300">"Technothlon Web Module Lead"</span>
                  </div>
                  <span className="text-slate-400">]</span>
                </div>

                <div>
                  <span className="text-purple-400">{"}"}</span>
                </div>
              </div>

              {/* Live Run Bar */}
              <div className="px-5 py-3 bg-slate-900/10 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-500">
                <div className="flex items-center gap-1.5 text-cyan-400/80">
                  <Play size={10} className="fill-cyan-400/80" />
                  <span>main.js: execution success</span>
                </div>
                <span>JSON</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
