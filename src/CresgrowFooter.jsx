import React from 'react';

const CresgrowFooter = () => {
  return (
    <footer className="w-full bg-[#0A0A0A] text-white pt-24 pb-8 font-sans selection:bg-[#007B4A] selection:text-white border-t border-white/5">
      <div className="max-w-[90rem] mx-auto px-6 md:px-12">
        
        {/* Top Grid: Navigation & Socials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-24">
          
          {/* Column 1: Short Bio */}
          <div className="lg:col-span-2 pr-0 lg:pr-24">
            <h4 className="text-xl font-serif font-bold mb-6 tracking-tight">cres<span className="text-[#007B4A]">grow</span></h4>
            <p className="text-white/50 leading-relaxed font-medium">
              We engineer digital excellence. High-performance, scalable software solutions designed to streamline your operations and maximize conversions.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-widest font-bold text-white/40 mb-2">Navigation</h4>
            {['About Us', 'Our Services', 'Process', 'Industries', 'Portfolio'].map((link) => (
              <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-white/70 hover:text-[#007B4A] transition-colors w-fit font-medium">
                {link}
              </a>
            ))}
          </div>

          {/* Column 3: Social Media */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-widest font-bold text-white/40 mb-2">Social</h4>
            {['LinkedIn', 'Twitter (X)', 'Instagram', 'GitHub'].map((social) => (
              <a key={social} href="#" className="text-white/70 hover:text-[#007B4A] transition-colors w-fit font-medium">
                {social}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Section: Copyright & Massive Watermark */}
        <div className="flex flex-col border-t border-white/10 pt-12">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
            <p className="text-white/40 text-sm font-medium">
              &copy; {new Date().getFullYear()} Cresgrow. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm font-medium text-white/40">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>

          {/* Massive Brand Watermark */}
          <div className="w-full overflow-hidden flex justify-center items-center pointer-events-none select-none opacity-[0.03]">
            <h1 
              className="font-extrabold tracking-tighter leading-none text-white text-center w-full"
              style={{ fontSize: 'clamp(5rem, 18vw, 20rem)' }}
            >
              CRESGROW
            </h1>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default CresgrowFooter;