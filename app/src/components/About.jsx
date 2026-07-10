import React from 'react';
import { Briefcase, GraduationCap, Code, Shield } from 'lucide-react';

const stats = [
  { value: '12+', label: 'Projects Shipped' },
  { value: '9+', label: 'Technologies In Stack' },
  { value: '3+', label: 'Years of Coding' },
  { value: '2+', label: 'Campus Leadership Roles' },
];

export default function About() {
  return (
    <section id="about" className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Background glowing blurred orbs */}
      <div className="absolute top-[20%] left-[5%] w-96 h-96 rounded-full bg-blue-900/10 blur-[130px] pointer-events-none animate-float-1" />
      <div className="absolute bottom-[20%] right-[5%] w-80 h-80 rounded-full bg-cyan-900/10 blur-[120px] pointer-events-none animate-float-2" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* Section Title */}
        <div className="text-center md:text-left mb-20">
          <span className="text-xs font-bold text-cyan-500 uppercase tracking-widest block mb-3 font-mono">01 / About Me</span>
          <h2 className="font-heading font-black text-4xl md:text-6xl text-white tracking-normal leading-tight">
            My Journey &amp; Roles
          </h2>
          <div className="w-16 h-1 bg-cyan-500 rounded mt-5 mx-auto md:mx-0" />
        </div>

        {/* Content Grid - Expanded with Symmetrical Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Left Column - col-span-8 (Leadership, Dev & Business Cards) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            
            {/* Card 1: Coding Club Leadership */}
            <div className="p-8 rounded-3xl glass-card flex flex-col justify-between h-full">
              <div>
                <h3 className="font-heading text-xl font-bold text-white mb-5 flex items-center gap-2.5">
                  <Shield className="text-cyan-500" size={22} />
                  Coding Club Leader
                </h3>
                <p className="font-sans text-sm md:text-base text-slate-400 leading-relaxed font-light">
                  Serving as the **Deputy Coordinator at the IIT Guwahati Coding Club** (Software Development Modules). 
                  I architect scalable code pipelines, lead student workshops, and coordinate software project modules across campus.
                </p>
              </div>
            </div>

            {/* Card 2: Startup Founder */}
            <div className="p-8 rounded-3xl glass-card flex flex-col justify-between h-full">
              <div>
                <h3 className="font-heading text-xl font-bold text-white mb-5 flex items-center gap-2.5">
                  <Briefcase className="text-cyan-500" size={22} />
                  Founder @ GiftAlchemy
                </h3>
                <p className="font-sans text-sm md:text-base text-slate-400 leading-relaxed font-light">
                  Bootstrapped and scaled **GiftAlchemy**, a custom surprise experiences and gifting startup. 
                  Developed all e-commerce systems, database schemas, personalized checkout experiences, and managed logistics operations.
                </p>
              </div>
            </div>

            {/* Card 3: Technothlon Web Lead */}
            <div className="p-8 rounded-3xl glass-card md:col-span-2 flex flex-col justify-between">
              <div>
                <h3 className="font-heading text-xl font-bold text-white mb-4 flex items-center gap-2.5">
                  <Code className="text-cyan-500" size={22} />
                  Technothlon Web Coordinator
                </h3>
                <p className="font-sans text-sm md:text-base text-slate-405 leading-relaxed font-light">
                  Active Coordinator in the **Technothlon Web Module** team. Refactored the UI and added custom, 
                  interactive year-wise Past Year Questions (PYQs) modules to **Technopedia**, the official learning portal of Technothlon.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column - col-span-4 (Profile picture & Education) */}
          <div className="lg:col-span-4 flex">
            <div className="p-8 rounded-3xl glass-card flex flex-col justify-between w-full relative overflow-hidden group">
              {/* Profile Image with subtle scale hover */}
              <div className="w-full aspect-square rounded-2xl overflow-hidden mb-6 border border-slate-800 relative bg-slate-950">
                <img 
                  src="/profile.jpg" 
                  alt="Akash Roy" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div>
                <h3 className="font-heading text-xl font-black text-white">Akash Roy</h3>
                <p className="font-sans text-sm text-cyan-555 font-semibold uppercase tracking-wider font-mono mt-1">
                  Chemical Engineering
                </p>
                <p className="font-sans text-xs text-slate-500">IIT Guwahati • Class of 2027</p>
              </div>
              
              <div className="mt-6 pt-6 border-t border-slate-900 text-xs md:text-sm text-slate-450 leading-relaxed font-light">
                Leveraging chemical engineering thermodynamics, algorithmic optimization, and full-stack software development to build modern digital products.
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row - Spanned wide in 4-columns */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="p-8 rounded-2xl glass-card text-center hover:border-cyan-500/20 transition-all duration-300">
              <span className="block text-4xl font-black text-cyan-500 font-heading tracking-tight leading-none mb-2">{stat.value}</span>
              <span className="block text-xs text-slate-500 font-bold uppercase tracking-widest font-mono mt-1">{stat.label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
