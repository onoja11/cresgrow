import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CresgrowCTA = () => {
  return (
    <section className="relative w-full bg-[#007B4A] text-white py-32 sm:py-40 font-sans selection:bg-white selection:text-[#007B4A] overflow-hidden">
      
      {/* Subtle Architectural Grid layered over the green */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <span className="text-white/70 font-medium tracking-widest uppercase text-xs mb-8 block">
            The Next Step
          </span>
          
          <h2 
            className="font-serif font-semibold tracking-tight text-white leading-[1.1] mb-6"
            style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}
          >
            Ready to grow your business?
          </h2>
          
          <p className="text-white/80 text-lg sm:text-xl md:text-2xl font-serif italic mb-12 max-w-2xl mx-auto">
            Let's build something amazing together.
          </p>

          <button className="group flex items-center justify-center gap-4 px-10 py-5 bg-white text-slate-900 text-sm uppercase tracking-widest font-bold hover:bg-slate-100 transition-all duration-300 mx-auto">
            Book a Free Consultation
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default CresgrowCTA;