import React from 'react';
import { motion } from 'framer-motion';

const CresgrowHero = () => {
  const smoothEase = [0.22, 1, 0.36, 1];

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: smoothEase } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  };

  const waveVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (custom) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 3, ease: smoothEase, delay: custom * 0.2 },
        opacity: { duration: 2, delay: custom * 0.2 },
      },
    }),
  };

  return (
    <div className="relative min-h-[100svh] w-full bg-[#FAFAFA] overflow-hidden flex flex-col justify-center font-sans pt-24 pb-32">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <motion.div
        className="relative z-10 w-full max-w-[90rem] mx-auto px-6 md:px-12 flex flex-col"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUpVariant} className="flex items-center gap-4 mb-12 sm:mb-16">
          <div className="w-12 h-[1px] bg-slate-900" />
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-slate-900">
            Expert Web Development
          </span>
        </motion.div>

        <div className="flex flex-col mb-12 lg:mb-20">
          <motion.div variants={fadeUpVariant} className="overflow-hidden mb-2">
            <h1 
              className="font-extrabold tracking-tighter leading-[0.9] text-slate-900"
              style={{ fontSize: 'clamp(4rem, 12vw, 11rem)' }}
            >
              cres<span className="text-[#007B4A]">grow</span>
            </h1>
          </motion.div>
          
          <motion.div variants={fadeUpVariant}>
            <h2 
              className="font-serif italic text-slate-600 leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)' }}
            >
              Grow your business <br className="hidden md:block" />
              <span className="font-serif text-slate-900 not-italic font-medium">with absolute confidence.</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <motion.div variants={fadeUpVariant} className="lg:col-span-5">
            <p className="text-slate-600 text-lg sm:text-xl leading-relaxed max-w-md">
              We build fast, reliable websites and apps that help your business run smoother and attract more customers. Custom-made for your exact needs—no generic templates, no cutting corners.
            </p>
          </motion.div>

          <motion.div variants={fadeUpVariant} className="lg:col-span-7 flex flex-col sm:flex-row gap-6 lg:justify-end">
            <button className="px-10 py-5 bg-slate-900 text-white text-sm uppercase tracking-widest font-bold hover:bg-[#007B4A] transition-all duration-300">
              Start Growing
            </button>
            <button className="px-10 py-5 bg-transparent border border-slate-900 text-slate-900 text-sm uppercase tracking-widest font-bold hover:bg-slate-100 transition-all duration-300">
              View Our Work
            </button>
          </motion.div>
        </div>

        <motion.div 
          variants={fadeUpVariant}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-16 mt-16 border-t border-slate-200"
        >
          {['[01] Fast Loading Speeds', '[02] Built to Grow With You', '[03] 24/7 Expert Support'].map((feature, idx) => (
            <div key={idx} className="text-sm font-bold uppercase tracking-widest text-slate-900">
              {feature}
            </div>
          ))}
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 w-full h-[25vh] sm:h-[35vh] pointer-events-none opacity-80">
        <svg viewBox="0 0 1440 400" className="absolute bottom-0 w-full h-full preserve-3d" fill="none" preserveAspectRatio="none">
          <motion.path d="M-100,350 C200,200 400,450 800,250 C1100,100 1300,300 1540,200" stroke="#A7D7C5" strokeWidth="2" strokeLinecap="round" variants={waveVariants} initial="hidden" animate="visible" custom={1} />
          <motion.path d="M-100,400 C250,250 500,150 900,300 C1200,400 1350,250 1540,150" stroke="#007B4A" strokeWidth="3" strokeOpacity="0.6" strokeLinecap="round" variants={waveVariants} initial="hidden" animate="visible" custom={2} />
          <motion.path d="M-100,250 C150,400 350,200 750,350 C1050,450 1250,200 1540,300" stroke="#004D2E" strokeWidth="2" strokeOpacity="0.8" strokeLinecap="round" variants={waveVariants} initial="hidden" animate="visible" custom={3} />
        </svg>
      </div>
    </div>
  );
};

export default CresgrowHero;