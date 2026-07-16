import React from 'react';
import { motion } from 'framer-motion';

const processSteps = [
  {
    num: "01",
    title: "Discovery",
    desc: "We don't guess. We sit down with you to understand your exact business goals, your customers, and what success actually looks like for you."
  },
  {
    num: "02",
    title: "Blueprint",
    desc: "Before we write a single line of code, we map out the entire structure and design so you know exactly how it will look and work."
  },
  {
    num: "03",
    title: "Development",
    desc: "Our engineers build your system from scratch. We focus on writing clean, fast code so your website or app runs flawlessly."
  },
  {
    num: "04",
    title: "Launch & Scale",
    desc: "We test everything, push it live to the world, and set up the tools you need to track your growth and scale up smoothly."
  }
];

const CresgrowProcess = () => {
  const smoothEase = [0.22, 1, 0.36, 1];

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: smoothEase } }
  };

  return (
    <section id="process" className="relative w-full bg-[#FAFAFA] text-slate-900 py-32 sm:py-48 font-sans selection:bg-[#007B4A] selection:text-white overflow-hidden">
      
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="relative z-10 max-w-[90rem] mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-20 lg:gap-12">
        
        {/* Left Column: Sticky Header */}
        <div className="lg:w-1/3">
          <div className="lg:sticky lg:top-40">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="flex flex-col gap-6"
            >
              <div className="flex items-center gap-4 border-b border-slate-300 pb-6 mb-4">
                <span className="text-[#007B4A] font-medium tracking-widest uppercase text-xs">
                  Section V
                </span>
                <span className="text-slate-400 uppercase tracking-widest text-xs">
                  The Journey
                </span>
              </div>
              
              <h2 
                className="font-serif font-semibold tracking-tight text-slate-900 leading-[1.1]"
                style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}
              >
                Our Process.
              </h2>
              
              <p className="text-slate-500 text-sm sm:text-base uppercase tracking-widest leading-relaxed pt-4">
                A precise, step-by-step system for predictable success.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Right Column: Scrolling Steps */}
        <div className="lg:w-2/3 flex flex-col pt-8 lg:pt-0">
          {processSteps.map((step, index) => (
            <motion.div 
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-20%" }}
              variants={fadeUpVariant}
              className="relative group border-t border-slate-200 py-16 sm:py-24 first:border-t-0 lg:first:pt-0"
            >
              
              {/* Massive Typographic Watermark (The outlined numbers) */}
              <div 
                className="absolute top-10 sm:top-12 left-0 font-serif font-extrabold text-transparent select-none pointer-events-none transition-colors duration-700 group-hover:text-[#007B4A]/5"
                style={{ 
                  fontSize: 'clamp(8rem, 20vw, 16rem)',
                  lineHeight: '0.8',
                  WebkitTextStroke: '2px rgba(0,0,0,0.05)',
                  zIndex: 0
                }}
              >
                {step.num}
              </div>

              {/* Text Content layered over the watermark */}
              <div className="relative z-10 flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12 pt-16 sm:pt-24 pl-4 sm:pl-8">
                
                <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight md:w-1/3 group-hover:text-[#007B4A] transition-colors duration-500">
                  {step.title}
                </h3>
                
                <p className="text-slate-600 text-lg sm:text-xl leading-relaxed md:w-2/3 font-medium">
                  {step.desc}
                </p>
                
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CresgrowProcess;