import React, { useState, useEffect } from 'react';
import { Menu, X, Code2, Globe } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#tech' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const topOffset = target.offsetTop - 100;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl rounded-2xl border transition-all duration-500 font-mono ${
        scrolled
          ? 'bg-[#030014]/80 border-slate-900 shadow-[0_15px_50px_rgba(0,0,0,0.8),inset_0_1px_0_0_rgba(255,255,255,0.05)] backdrop-blur-md py-3 px-6'
          : 'bg-transparent border-transparent py-5 px-6'
      }`}
    >
      <div className="flex items-center justify-between">
        {/* Brand Logo - Coder Styled */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="font-heading font-black text-white text-xl tracking-wider hover:text-cyan-400 transition-colors flex items-center gap-2 group"
        >
          <Code2 size={20} className="text-cyan-400 group-hover:rotate-12 transition-transform" />
          <span>akash.dev</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const sectionName = link.href.substring(1);
            const isActive = activeSection === sectionName;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-xs font-semibold tracking-widest transition-all relative py-1 uppercase hover:text-cyan-400 ${
                  isActive ? 'text-cyan-400' : 'text-slate-400'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full" />
                )}
              </a>
            );
          })}
          
          {/* Newly launched App indicator button */}
          <a
            href="https://ankasurprise.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-purple-550/20 bg-purple-605/10 text-purple-400 hover:bg-purple-600 hover:text-white transition-all text-xs font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(168,85,247,0.1)] cursor-pointer"
          >
            <Globe size={13} />
            Anka Surprise
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 rounded-xl border border-slate-900 bg-[#030014]/95 p-5 space-y-4 backdrop-blur-lg shadow-2xl">
          {navLinks.map((link) => {
            const sectionName = link.href.substring(1);
            const isActive = activeSection === sectionName;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`block text-sm font-semibold py-1 uppercase tracking-wider ${
                  isActive ? 'text-cyan-400 border-l-2 border-cyan-500 pl-3' : 'text-zinc-400 pl-3'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-2 pl-3">
            <a
              href="https://ankasurprise.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-purple-650 hover:bg-purple-600 text-white text-xs font-bold w-full justify-center shadow-lg shadow-purple-600/20 uppercase tracking-wider cursor-pointer"
            >
              <Globe size={14} />
              Visit Anka Surprise
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
