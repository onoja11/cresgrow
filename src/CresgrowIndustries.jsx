import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const industriesData = [
  { name: "Healthcare", desc: "Secure patient & clinic systems" },
  { name: "Education", desc: "E-learning & campus platforms" },
  { name: "Finance", desc: "Fintech & secure trading apps" },
  { name: "Real Estate", desc: "Property listings & agency tools" },
  { name: "Restaurants", desc: "Ordering & reservation systems" },
  { name: "Retail", desc: "High-converting online stores" },
  { name: "Construction", desc: "Project & team management apps" },
  { name: "Agriculture", desc: "Supply chain & tracking tools" },
  { name: "Startups", desc: "Rapid launching & scaling tech" },
  { name: "NGOs", desc: "Donation & outreach platforms" },
];

const CresgrowIndustries = () => {
  const smoothEase = [0.22, 1, 0.36, 1];

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: smoothEase } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <section id="industries" className="relative w-full bg-[#0A0A0A] text-white py-32 sm:py-48 font-sans selection:bg-[#007B4A] selection:text-white overflow-hidden">
      
      {/* Subtle background noise/grid to keep the architectural feel */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="relative z-10 max-w-[90rem] mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="flex flex-col gap-8 mb-24 lg:mb-32 border-b border-white/10 pb-12"
        >
          <div className="flex items-center gap-6">
            <span className="text-[#007B4A] font-medium tracking-widest uppercase text-xs">
              Section VI
            </span>
            <span className="text-white/40 uppercase tracking-widest text-xs">
              Our Reach
            </span>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 
              className="font-serif font-semibold tracking-tight text-white leading-[1.1]"
              style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)' }}
            >
              Industries We Serve.
            </h2>
            <p className="text-white/50 text-sm sm:text-base max-w-sm uppercase tracking-widest leading-relaxed md:pb-3">
              Tailored technology for every market sector.
            </p>
          </div>
        </motion.div>

        {/* 
          Massive Typographic List 
          Instead of a grid of boxes, this is a strict, interactive list. 
        */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col w-full"
        >
          {industriesData.map((industry, index) => (
            <motion.div 
              key={index}
              variants={fadeUpVariant}
              className="group relative flex flex-col md:flex-row md:items-center justify-between border-b border-white/10 py-8 sm:py-10 cursor-pointer"
            >
              
              {/* Background Hover Highlight */}
              <div className="absolute inset-0 bg-white/5 scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 ease-out -z-10" />

              {/* Left Side: Massive Industry Name */}
              <div className="flex items-center gap-6 sm:gap-12 transition-transform duration-500 ease-out group-hover:translate-x-4">
                <span className="font-serif italic text-white/20 text-xl sm:text-2xl w-8 text-right hidden sm:block">
                  {(index + 1).toString().padStart(2, '0')}
                </span>
                <h3 
                  className="font-serif font-medium text-white transition-colors duration-500 group-hover:text-[#007B4A]"
                  style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
                >
                  {industry.name}
                </h3>
              </div>

              {/* Right Side: Plain-English Description & Arrow */}
              <div className="flex items-center gap-8 mt-4 md:mt-0 transition-transform duration-500 ease-out md:group-hover:-translate-x-4">
                <p className="text-white/50 text-sm sm:text-base uppercase tracking-widest font-medium">
                  {industry.desc}
                </p>
                <ArrowRight className="text-white/20 group-hover:text-white transition-colors duration-500 hidden md:block" size={24} strokeWidth={1.5} />
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default CresgrowIndustries;