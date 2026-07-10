import React, { useState, useEffect } from 'react';
import { ExternalLink, Gift, Sparkles, FolderGit2, Cpu, ClipboardList, BookOpen } from 'lucide-react';

// Custom inline GitHub icon to avoid missing exports in lucide-react
const GithubIcon = ({ size = 18, className = "" }) => (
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
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const iconMap = {
  ClipboardList: <ClipboardList size={22} className="text-blue-400" />,
  BookOpen: <BookOpen size={22} className="text-cyan-400" />,
  Gift: <Gift size={22} className="text-teal-400" />,
  Cpu: <Cpu size={22} className="text-violet-400" />,
  FolderGit2: <FolderGit2 size={20} className="text-zinc-550 group-hover:text-blue-400 transition-colors" />
};

// High-reliability Fallback Projects Data
const fallbackProjects = [
  {
    title: 'Doctor Queue System',
    sub: 'Real-time Clinic Queue Manager',
    description: 'Designed a real-time hospital clinic queue manager. Features receptionist controllers, estimated wait timers, average consultation logs, and a dedicated patient tracker showing members ahead.',
    tag: 'Featured Web App',
    link: 'https://queue-management-system-frontend-eight.vercel.app/reception',
    github: 'https://github.com/akashroy8210',
    tags: ['React JS', 'Node JS', 'Express JS', 'WebSocket', 'Socket', 'REST API'],
    iconType: 'ClipboardList'
  },
  {
    title: 'Technopedia Portal',
    sub: 'Technothlon Learning Platform',
    description: 'Overhauled the user interface and added a year-wise Past Year Questions (PYQs) archive system for the official learning and quiz portal of Technothlon, the international school championship organized by IIT Guwahati.',
    tag: 'Campus Contribution',
    link: 'https://technothlon.techniche.org.in/technopedia-login',
    github: 'https://github.com/akashroy8210',
    tags: ['React JS', 'Tailwind CSS', 'Node JS', 'Express JS', 'REST API'],
    iconType: 'BookOpen'
  },
  {
    title: 'GiftAlchemy',
    sub: 'Live Gifting & Custom Box Venture',
    description: 'My live surprise experiences startup. We design, package, and ship premium customized surprise gift boxes and plan curated anniversary/birthday experience packages. The platform handles direct ordering, personalization parameters, and automated tracking integrations.',
    tag: 'Live Business',
    link: 'https://giftalchemy.com',
    tags: ['Business Operations', 'E-Commerce', 'Brand Design', 'Logistics'],
    iconType: 'Gift'
  },
  {
    title: 'QuizFlow',
    sub: 'Vite React Quiz App',
    description: 'An interactive React-based quiz application that allows real-time score tracking, category selections, and timed challenges.',
    tag: 'Interactive Quiz App',
    link: 'https://akashroy8210.github.io/quiz-app/',
    github: 'https://github.com/akashroy8210/quiz-app',
    tags: ['React JS', 'JavaScript', 'HTML CSS', 'Vite'],
    iconType: 'FolderGit2'
  }
];

export default function Projects() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [loading, setLoading] = useState(true);

  // Fetch dynamic projects from Express API database
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const apiBase = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';
        const response = await fetch(`${apiBase}/api/projects`);
        if (response.ok) {
          const data = await response.json();
          if (data && data.length > 0) {
            setProjects(data);
          }
        }
      } catch (err) {
        console.log('Error pulling live database projects, using cache fallback:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Partition projects
  const featured = projects.filter(
    (p) => p.tag === 'Featured Web App' || p.tag === 'Campus Contribution' || p.tag === 'Live Business'
  );
  
  const normal = projects.filter(
    (p) => !(p.tag === 'Featured Web App' || p.tag === 'Campus Contribution' || p.tag === 'Live Business')
  );

  return (
    <section id="projects" className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[20%] left-[5%] w-72 h-72 rounded-full bg-blue-955/10 blur-[120px] pointer-events-none animate-float-3" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold text-cyan-500 uppercase tracking-widest block mb-3 font-mono">03 / Works</span>
          <h2 className="font-heading font-black text-4xl md:text-6xl text-white tracking-normal leading-normal">
            My Built Projects
          </h2>
          <div className="w-16 h-1 bg-cyan-500 rounded mt-5 mx-auto" />
        </div>

        {/* Featured Projects Highlight Stack */}
        <div className="space-y-10 mb-16">
          {featured.map((proj) => (
            <div
              key={proj.title}
              className="p-10 md:p-14 glass-card glass-card-hover transition-all duration-500 relative overflow-hidden group"
            >
              {/* Ambient inner glow */}
              <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-blue-500/10 blur-3xl pointer-events-none group-hover:bg-blue-500/20 transition-all duration-500" />
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* Details */}
                <div className="lg:col-span-8 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-650/10 border border-blue-600/20 text-blue-400 text-xs font-extrabold tracking-widest uppercase font-mono">
                    <Sparkles size={14} />
                    {proj.tag}
                  </div>
                  
                  <h3 className="font-heading font-black text-3xl md:text-4xl text-white tracking-normal leading-tight flex flex-wrap items-center gap-3">
                    {proj.title}
                    <span className="text-sm md:text-base font-sans font-normal text-zinc-500">{proj.sub}</span>
                  </h3>
                  
                  <p className="font-sans text-sm md:text-base text-slate-355 leading-relaxed font-light">
                    {proj.description}
                  </p>
                  
                  {/* Tech/Tags */}
                  <div className="flex flex-wrap gap-2.5 pt-3">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-1.5 text-xs font-semibold rounded-full bg-slate-900 border border-slate-800 text-slate-450 group-hover:border-blue-600/25 group-hover:text-blue-300 transition-colors font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions button */}
                <div className="lg:col-span-4 flex items-center lg:justify-end">
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full lg:w-auto px-10 py-5 rounded-2xl font-bold text-white bg-blue-600 hover:bg-blue-550 transition-all shadow-[0_0_35px_rgba(59,130,246,0.3)] flex items-center justify-center gap-2.5 group cursor-pointer text-center uppercase tracking-wider text-sm"
                  >
                    {iconMap[proj.iconType] || <FolderGit2 size={22} />}
                    Visit {proj.title}
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Regular Projects Cards Grid */}
        <div className="flex justify-center">
          {normal.map((project) => (
            <div
              key={project.title}
              className="p-8 rounded-3xl glass-card glass-card-hover flex flex-col group max-w-md w-full"
            >
              {/* Header Icon */}
              <div className="flex items-center justify-between mb-8">
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 text-zinc-550 group-hover:text-blue-400 transition-colors">
                  {iconMap[project.iconType] || <FolderGit2 size={20} />}
                </div>
                
                <div className="flex items-center gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-555 hover:text-white transition-colors"
                      title="View Code on GitHub"
                    >
                      <GithubIcon size={18} />
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-555 hover:text-cyan-400 transition-colors"
                      title="View Live Demo"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>

              {/* Title & Description */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-heading font-bold text-xl text-white group-hover:text-blue-400 transition-colors duration-300 leading-snug">
                    {project.title}
                  </h4>
                  <p className="font-sans text-sm text-slate-400 mt-4 leading-relaxed font-light">
                    {project.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10.5px] font-bold text-slate-500 bg-slate-900 border border-slate-850 px-2.5 py-1 rounded font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
