import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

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
      const scrollPosition = window.scrollY + 100;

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
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-900/60 py-3.5'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex items-center justify-between">
        {/* Brand Logo - Styled Text */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="font-heading font-black text-white text-2xl tracking-widest hover:opacity-80 transition-opacity"
        >
          AKASH ROY
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => {
            const sectionName = link.href.substring(1);
            const isActive = activeSection === sectionName;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`font-sans text-sm font-medium tracking-widest transition-all relative py-1 uppercase hover:text-cyan-400 ${
                  isActive ? 'text-white font-bold' : 'text-slate-400'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-cyan-400 rounded-full" />
                )}
              </a>
            );
          })}
          
          <a
            href="https://giftalchemy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-cyan-550/20 bg-cyan-605/10 text-cyan-400 hover:bg-cyan-600 hover:text-white transition-all text-xs font-bold uppercase tracking-wider"
          >
            GiftAlchemy
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-zinc-400 hover:text-white transition-colors"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-950/98 border-b border-slate-900 px-6 py-8 space-y-5 absolute top-full left-0 right-0 backdrop-blur-lg">
          {navLinks.map((link) => {
            const sectionName = link.href.substring(1);
            const isActive = activeSection === sectionName;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`block font-sans text-base font-semibold py-1.5 uppercase ${
                  isActive ? 'text-cyan-400 border-l-2 border-cyan-500 pl-3' : 'text-zinc-400 pl-3'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-3 pl-3">
            <a
              href="https://giftalchemy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-lg bg-cyan-605 text-white text-sm font-bold w-full justify-center shadow-lg shadow-cyan-600/20 uppercase tracking-wider"
            >
              Visit GiftAlchemy Business
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
