import React from 'react';
import { Briefcase, GraduationCap, Code, Shield, Terminal, Milestone } from 'lucide-react';

const stats = [
  { value: '12+', label: 'Projects Shipped' },
  { value: '9+', label: 'Technologies In Stack' },
  { value: '3+', label: 'Years of Coding' },
  { value: '2+', label: 'Campus Leadership Roles' },
];

export default function About() {
  return (
    <section id="about" className="py-32 bg-[#030014] relative overflow-hidden">
      {/* Background glowing blurred orbs */}
      <div className="absolute top-[20%] left-[5%] w-96 h-96 rounded-full bg-blue-900/10 blur-[130px] pointer-events-none animate-float-1" />
      <div className="absolute bottom-[20%] right-[5%] w-80 h-80 rounded-full bg-cyan-900/10 blur-[120px] pointer-events-none animate-float-2" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* Section Title */}
        <div className="text-center md:text-left mb-20">
          <span className="text-xs font-bold text-cyan-500 uppercase tracking-widest block mb-3 font-mono">01 / Dev Profile</span>
          <h2 className="font-heading font-black text-4xl md:text-6xl text-white tracking-normal leading-tight">
            Journey &amp; Major Roles
          </h2>
          <div className="w-16 h-1 bg-cyan-500 rounded mt-5 mx-auto md:mx-0" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Left Column (col-span-8) - Stack of Roles with Coder Theme Details */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Row 1: Split Roles - Startup & Coding Club */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Card A: Anka Surprise Founder */}
              <div className="p-8 rounded-3xl glass-card flex flex-col justify-between h-full relative group">
                {/* Visual accent top right */}
                <div className="absolute top-6 right-6 font-mono text-[9px] text-purple-400 border border-purple-500/25 px-2.5 py-1 rounded bg-purple-500/5">
                  live_venture
                </div>

                <div>
                  <h3 className="font-heading text-xl font-bold text-white mb-5 flex items-center gap-2.5">
                    <Briefcase className="text-purple-400" size={22} />
                    Founder @ Anka Surprise
                  </h3>
                  <p className="font-sans text-sm md:text-base text-slate-400 leading-relaxed font-light">
                    Bootstrapped and launched **Anka Surprise** (`ankasurprise.in`), a customized surprise experiences e-commerce startup. 
                    I designed the custom booking logic, payment portals, and direct tracking integrations.
                  </p>
                </div>
              </div>

              {/* Card B: Coding Club Leader */}
              <div className="p-8 rounded-3xl glass-card flex flex-col justify-between h-full relative group">
                <div className="absolute top-6 right-6 font-mono text-[9px] text-cyan-400 border border-cyan-500/25 px-2.5 py-1 rounded bg-cyan-500/5">
                  campus_lead
                </div>

                <div>
                  <h3 className="font-heading text-xl font-bold text-white mb-5 flex items-center gap-2.5">
                    <Shield className="text-cyan-400" size={22} />
                    Coding Club Leader
                  </h3>
                  <p className="font-sans text-sm md:text-base text-slate-400 leading-relaxed font-light">
                    Serving as the **Deputy Coordinator at the IIT Guwahati Coding Club** (Software Development Modules). 
                    I lead campus work groups, host developer bootcamps, and review system project architectures.
                  </p>
                </div>
              </div>

            </div>

            {/* Row 2: Wide Role - Technothlon */}
            <div className="p-8 rounded-3xl glass-card flex flex-col justify-between relative group">
              <div className="absolute top-6 right-6 font-mono text-[9px] text-emerald-450 border border-emerald-500/25 px-2.5 py-1 rounded bg-emerald-500/5">
                web_module
              </div>

              <div>
                <h3 className="font-heading text-xl font-bold text-white mb-4 flex items-center gap-2.5">
                  <Code className="text-emerald-405" size={22} />
                  Technothlon Web Coordinator
                </h3>
                <p className="font-sans text-sm md:text-base text-slate-400 leading-relaxed font-light">
                  Active Coordinator in the **Technothlon Web Module** team. Refactored the portal UI and designed 
                  an interactive year-wise archive page containing Past Year Questions (PYQs) inside **Technopedia**, 
                  the official international school championship learning portal of IIT Guwahati.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column (col-span-4) - Visual Profile Card */}
          <div className="lg:col-span-4 flex">
            <div className="p-8 rounded-3xl glass-card flex flex-col justify-between w-full relative overflow-hidden group">
              {/* Profile Image with subtle scale hover */}
              <div className="w-full aspect-square rounded-2xl overflow-hidden mb-6 border border-slate-900 relative bg-slate-950">
                <img 
                  src="/profile.jpg" 
                  alt="Akash Roy" 
                  className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-500"
                />
                
                {/* Inner overlay glow */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
              </div>

              <div>
                <span className="font-mono text-[9px] text-cyan-400 uppercase tracking-widest block mb-1">student_profile</span>
                <h3 className="font-heading text-2xl font-black text-white">Akash Roy</h3>
                <p className="font-mono text-xs text-slate-400 mt-1 font-semibold uppercase tracking-wider">
                  Chemical Engineering @ IITG
                </p>
                <p className="font-mono text-[10px] text-slate-500 mt-0.5">Class of 2027 • IIT Guwahati</p>
              </div>
              
              <div className="mt-6 pt-6 border-t border-slate-900/60 font-mono text-[11px] text-slate-550 leading-relaxed">
                <span className="text-cyan-500">// mission statement</span> <br />
                Combining quantitative engineering concepts, backend systems integration, and clean client design architectures to deploy real-world startups.
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row - Spanned wide in 4-columns */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="p-6 rounded-2xl glass-card text-center hover:border-cyan-500/20 transition-all duration-300">
              <span className="block text-3xl font-black text-cyan-500 font-mono tracking-tight leading-none mb-1">{stat.value}</span>
              <span className="block text-[9px] text-slate-500 font-bold uppercase tracking-wider font-mono mt-1">{stat.label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
