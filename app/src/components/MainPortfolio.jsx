import React, { useEffect } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import About from './About';
import TechStack from './TechStack';
import Projects from './Projects';
import Contact from './Contact';

export default function MainPortfolio() {
  const currentYear = new Date().getFullYear();

  // Dynamically increment visitor views counter in database stats on mount
  useEffect(() => {
    const incrementViews = async () => {
      try {
        const apiBase = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';
        await fetch(`${apiBase}/api/stats/view`, {
          method: 'POST'
        });
      } catch (err) {
        console.log('Failed to increment views stats:', err);
      }
    };
    incrementViews();
  }, []);

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen">
      {/* Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main>
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-900 bg-slate-955 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-550 text-xs md:text-sm font-medium text-center sm:text-left">
            &copy; {currentYear} Akash. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/akashroy8210"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs md:text-sm text-zinc-500 hover:text-cyan-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://giftalchemy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs md:text-sm text-zinc-500 hover:text-cyan-400 transition-colors"
            >
              GiftAlchemy Gifting Startup
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
