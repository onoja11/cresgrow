import React from 'react';
import { motion } from 'framer-motion';
import { Users, Clock, CreditCard, Headphones, LineChart, Cpu } from 'lucide-react';

const reasonsData = [
  {
    num: "01",
    title: "Experienced Team",
    desc: "We are a collective of seasoned experts who have built solutions for every scale of business. We know what works, and we know how to execute it flawlessly.",
    icon: <Users strokeWidth={1} size={32} />
  },
  {
    num: "02",
    title: "Fast Delivery",
    desc: "We respect your time. We map out strict timelines and deploy high-quality, fully tested solutions on schedule, without ever cutting corners.",
    icon: <Clock strokeWidth={1} size={32} />
  },
  {
    num: "03",
    title: "Affordable Pricing",
    desc: "Premium quality doesn't have to drain your budget. We offer clear, transparent, and upfront pricing with absolutely zero hidden fees.",
    icon: <CreditCard strokeWidth={1} size={32} />
  },
  {
    num: "04",
    title: "24/7 Support",
    desc: "Your business never sleeps, and neither do we. Our team is always on standby to keep your systems running smoothly around the clock.",
    icon: <Headphones strokeWidth={1} size={32} />
  },
  {
    num: "05",
    title: "Data Driven",
    desc: "We don't guess. Every single design choice and line of code is backed by hard data and research to ensure you get the maximum return on your investment.",
    icon: <LineChart strokeWidth={1} size={32} />
  },
  {
    num: "06",
    title: "Modern Technologies",
    desc: "We build with the latest, fastest, and most secure frameworks available. Your digital presence won't just look modern today; it is built to be future-proof.",
    icon: <Cpu strokeWidth={1} size={32} />
  }
];

const CresgrowWhyUs = () => {
  const smoothEase = [0.22, 1, 0.36, 1];

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: smoothEase } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  return (
    <section id="why-us" className="relative w-full bg-[#0A0A0A] text-white py-32 sm:py-48 font-sans selection:bg-[#007B4A] selection:text-white overflow-hidden">
      
      {/* Subtle Cinematic Glow */}
      <div className="absolute top-0 right-0 w-[60vw] h-[60vh] bg-[#007B4A] opacity-5 blur-[150px] rounded-full pointer-events-none translate-x-1/2 -translate-y-1/2" />
      
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="relative z-10 max-w-[90rem] mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="flex flex-col gap-8 mb-24 border-b border-white/10 pb-12"
        >
          {/* Eyebrow Labels */}
          <div className="flex items-center gap-6">
            <span className="text-[#007B4A] font-medium tracking-widest uppercase text-xs">
              Section IV
            </span>
            <span className="text-white/40 uppercase tracking-widest text-xs">
              The Advantage
            </span>
          </div>
          
          {/* Main Title & Subtitle */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 
              className="font-serif font-semibold tracking-tight text-white leading-[1.1]"
              style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)' }}
            >
              Why Choose Us.
            </h2>
            <p className="text-white/50 text-sm sm:text-base max-w-sm uppercase tracking-widest leading-relaxed md:pb-3">
              We eliminate the risks of standard agency partnerships.
            </p>
          </div>
        </motion.div>

        {/* 6-Point Grid System */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20"
        >
          {reasonsData.map((reason, index) => (
            <motion.div 
              key={index}
              variants={fadeUpVariant}
              className="group flex flex-col relative"
            >
              {/* Top Structural Line with Hover Animation */}
              <div className="w-full h-[1px] bg-white/10 mb-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full w-full bg-[#007B4A] -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out" />
              </div>

              {/* Number & Icon Row */}
              <div className="flex items-center justify-between mb-8">
                <span className="font-serif text-5xl font-light text-white/20 group-hover:text-white transition-colors duration-500">
                  {reason.num}
                </span>
                <div className="text-white/20 group-hover:text-[#007B4A] transition-colors duration-500">
                  {reason.icon}
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-2xl font-serif font-semibold text-white mb-4 tracking-tight">
                  {reason.title}
                </h3>
                <p className="text-white/50 text-base leading-relaxed">
                  {reason.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default CresgrowWhyUs;