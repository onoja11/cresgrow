import React from 'react';
import { motion } from 'framer-motion';

const CresgrowAbout = () => {
  const smoothEase = [0.22, 1, 0.36, 1];

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: smoothEase } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const values = [
    { num: "01", title: "Built to Last", desc: "We ignore passing fads. We build websites and apps that will grow alongside your business for years to come." },
    { num: "02", title: "Top Quality Work", desc: "We check every single detail before we launch. We do not deliver okay work; we deliver excellence." },
    { num: "03", title: "Clear & Honest", desc: "No confusing tech jargon and no hidden fees. You will always know exactly what we are doing and why." },
    { num: "04", title: "Your Team", desc: "We don't act like an outside vendor. We treat your business goals as our own, because your success proves our success." },
  ];

  return (
    <section id="about" className="relative w-full bg-[#0A0A0A] text-white overflow-hidden py-24 sm:py-32 font-sans selection:bg-[#007B4A] selection:text-white">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="flex items-center gap-6 mb-24 border-b border-white/10 pb-6"
        >
          <span className="text-[#007B4A] font-medium tracking-widest uppercase text-xs">Section II</span>
          <span className="text-white/40 uppercase tracking-widest text-xs">Behind The Growth</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-40">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="lg:col-span-7"
          >
            <motion.h2 
              variants={fadeUpVariant}
              className="font-serif italic text-white/50 mb-2"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
            >
              Our Story
            </motion.h2>
            <motion.h2 
              variants={fadeUpVariant}
              className="font-serif font-semibold tracking-tight text-white leading-[1.1]"
              style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}
            >
              We build <br /> digital success.
            </motion.h2>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="lg:col-span-5 flex flex-col gap-10 text-white/60 text-lg leading-relaxed pt-4 lg:pt-16"
          >
            <motion.p variants={fadeUpVariant}>
              Cresgrow is a team of dedicated web developers and designers. We don't just build basic websites; we create powerful digital tools that help your business stand out and succeed online.
            </motion.p>
            <motion.p variants={fadeUpVariant}>
              We started Cresgrow because we were tired of seeing businesses get handed slow websites, confusing code, and broken promises. We are here to give you beautiful design paired with technology that actually works flawlessly.
            </motion.p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, filter: "grayscale(100%)" }}
          whileInView={{ opacity: 1, filter: "grayscale(0%)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: smoothEase }}
          className="relative w-full h-[60vh] overflow-hidden mb-40 border border-white/10"
        >
          <motion.img 
            whileInView={{ scale: [1.05, 1] }}
            transition={{ duration: 2.5, ease: smoothEase }}
            viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2850&auto=format&fit=crop" 
            alt="The Cresgrow Team" 
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h3 
            variants={fadeUpVariant} 
            className="font-serif text-4xl sm:text-5xl text-white mb-16"
          >
            How We Work.
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 border-t border-white/10 pt-16">
            {values.map((val, idx) => (
              <motion.div key={idx} variants={fadeUpVariant} className="flex flex-col sm:flex-row gap-6 sm:gap-10 group">
                <span className="font-serif text-5xl sm:text-6xl font-light text-[#007B4A] opacity-80 group-hover:opacity-100 transition-opacity">
                  {val.num}
                </span>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-3 tracking-tight">{val.title}</h4>
                  <p className="text-white/50 leading-relaxed text-sm sm:text-base">{val.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default CresgrowAbout;