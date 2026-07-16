import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'Process', href: '#process' },
  { name: 'Industries', href: '#industries' },
  { name: 'Contact', href: '#contact' },
];

const CresgrowNavbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const smoothEase = [0.22, 1, 0.36, 1];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 font-sans ${
          scrolled ? 'bg-white/90 backdrop-blur-md py-4' : 'bg-transparent py-6'
        }`}
      >
        {/* Structural Bottom Border that animates in on scroll */}
        <div className={`absolute bottom-0 left-0 w-full h-[1px] bg-slate-200 transition-opacity duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'}`} />

        <div className="max-w-[90rem] mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-1 z-50">
            <span className={`text-2xl font-extrabold tracking-tighter transition-colors duration-300 ${mobileMenuOpen ? 'text-white' : 'text-slate-900'}`}>cres</span>
            <span className="text-2xl font-extrabold tracking-tighter text-[#007B4A]">grow</span>
          </a>

          {/* Desktop Links - Minimalist Typographic Hover */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="group relative text-sm font-semibold text-slate-600 hover:text-slate-900 uppercase tracking-widest transition-colors"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-slate-900 transition-all duration-300 ease-out group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA - Sharp Edges */}
          <div className="hidden lg:block">
            <a href="#contact" className="inline-block px-7 py-3 bg-[#007B4A] text-white text-xs uppercase tracking-widest font-bold hover:bg-[#005A36] transition-colors duration-300">
              Initiate Project
            </a>
          </div>

          {/* Mobile Toggle - Using Lucide Icons */}
          <button
            className={`lg:hidden relative z-50 p-2 transition-colors duration-300 ${mobileMenuOpen ? 'text-white' : 'text-slate-900'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu - Cinematic Full-Screen Takeover */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.8, ease: smoothEase }}
            className="fixed inset-0 z-40 bg-[#0A0A0A] flex flex-col justify-center px-8 sm:px-12"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1), duration: 0.8, ease: smoothEase }}
                  className="overflow-hidden"
                >
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif italic text-5xl sm:text-7xl text-white hover:text-[#007B4A] transition-colors"
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="absolute bottom-12 left-8 sm:left-12 right-8 sm:right-12 border-t border-white/10 pt-8"
            >
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block w-full py-5 text-center bg-white text-slate-900 text-sm uppercase tracking-widest font-bold hover:bg-[#007B4A] hover:text-white transition-colors duration-300">
                Initiate Project
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CresgrowNavbar;