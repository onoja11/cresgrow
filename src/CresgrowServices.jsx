import React from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, Smartphone, Cloud, Code2, 
  PenTool, Fingerprint, 
  TrendingUp, Megaphone, Zap, MoveUpRight 
} from 'lucide-react';

const servicesData = [
  {
    category: "Engineering & Architecture",
    services: [
      {
        title: "Website Development",
        desc: "Fast, secure, and beautiful websites that work perfectly on any device and are built to turn your visitors into paying customers.",
        icon: <Globe strokeWidth={1} size={40} />
      },
      {
        title: "Software Development",
        desc: "We build custom, powerful software tailored from scratch to solve your exact business challenges and streamline your daily operations.",
        icon: <Code2 strokeWidth={1} size={40} />
      },
      {
        title: "Mobile Apps",
        desc: "High-quality iOS and Android applications that keep your business right in your customers' pockets, beautifully designed and easy to use.",
        icon: <Smartphone strokeWidth={1} size={40} />
      },
      {
        title: "Cloud Solutions",
        desc: "Secure, reliable online infrastructure setup so your business applications can run smoothly and safely from anywhere in the world.",
        icon: <Cloud strokeWidth={1} size={40} />
      }
    ]
  },
  {
    category: "Design & Identity",
    services: [
      {
        title: "UI/UX Design",
        desc: "Clean, intuitive designs that make it incredibly easy for your customers to navigate your website and enjoy using your digital products.",
        icon: <PenTool strokeWidth={1} size={40} />
      },
      {
        title: "Brand Identity",
        desc: "Memorable logos, colors, and visual styling that give your business a strong, professional, and undeniable voice in the market.",
        icon: <Fingerprint strokeWidth={1} size={40} />
      }
    ]
  },
  {
    category: "Growth & Operations",
    services: [
      {
        title: "Business Automation",
        desc: "Smart tools that automatically handle your boring, repetitive daily tasks, saving your team hours of work and reducing human error.",
        icon: <Zap strokeWidth={1} size={40} />
      },
      {
        title: "SEO (Search Optimization)",
        desc: "Proven strategies that push your website to the top of Google search results so that more people can actually find your business online.",
        icon: <TrendingUp strokeWidth={1} size={40} />
      },
      {
        title: "Digital Marketing",
        desc: "Targeted online campaigns and strategies that put your brand directly in front of the people who are most likely to buy from you.",
        icon: <Megaphone strokeWidth={1} size={40} />
      }
    ]
  }
];

const CresgrowServices = () => {
  const smoothEase = [0.22, 1, 0.36, 1];

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: smoothEase } }
  };

  return (
    <section id="services" className="relative w-full bg-white text-slate-900 py-32 sm:py-48 font-sans selection:bg-[#007B4A] selection:text-white">
      
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="relative z-10 max-w-[90rem] mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="flex flex-col gap-8 mb-32 border-b border-slate-200 pb-12"
        >
          {/* Eyebrow Labels */}
          <div className="flex items-center gap-6">
            <span className="text-[#007B4A] font-medium tracking-widest uppercase text-xs">
              Section III
            </span>
            <span className="text-slate-400 uppercase tracking-widest text-xs">
              Capabilities
            </span>
          </div>
          
          {/* Main Title & Subtitle */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 
              className="font-serif font-semibold tracking-tight text-slate-900 leading-[1.1]"
              style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)' }}
            >
              Our Services.
            </h2>
            <p className="text-slate-500 text-sm sm:text-base max-w-sm uppercase tracking-widest leading-relaxed md:pb-3">
              Everything you need to succeed online, built from scratch.
            </p>
          </div>
        </motion.div>

        {/* Categories & Services Mapping */}
        <div className="flex flex-col gap-32 sm:gap-48">
          {servicesData.map((categoryGroup, index) => (
            <div 
              key={index} 
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 relative"
            >
              
              {/* Sticky Category Title (Left Column) */}
              <div className="lg:col-span-5 relative">
                <div className="lg:sticky lg:top-40">
                  <motion.h3 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="font-serif italic text-slate-400 mb-2 text-2xl sm:text-3xl"
                  >
                    Phase 0{index + 1}
                  </motion.h3>
                  <motion.h4 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="font-serif font-semibold tracking-tight text-slate-900 leading-[1.1]"
                    style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
                  >
                    {categoryGroup.category}.
                  </motion.h4>
                </div>
              </div>

              {/* Services List (Right Column) */}
              <div className="lg:col-span-7 flex flex-col">
                {categoryGroup.services.map((service, sIndex) => (
                  <motion.div 
                    key={sIndex}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="group border-t border-slate-200 pt-10 pb-16 sm:pb-20 flex flex-col sm:flex-row gap-8 sm:gap-12"
                  >
                    {/* Architectural Icon */}
                    <div className="text-slate-300 group-hover:text-[#007B4A] transition-colors duration-500 shrink-0">
                      {service.icon}
                    </div>

                    {/* Content & CTA */}
                    <div className="flex flex-col gap-6 w-full">
                      <h5 className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight">
                        {service.title}
                      </h5>
                      
                      <p className="text-slate-600 text-lg leading-relaxed max-w-xl">
                        {service.desc}
                      </p>

                      {/* Brutalist "Explore Service" Trigger */}
                      <div className="mt-4">
                        <button className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-bold text-slate-500 hover:text-slate-900 transition-colors duration-300 group/btn">
                          <span className="relative pb-1">
                            Explore Service
                            {/* Animated Underline */}
                            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-slate-900 transition-all duration-300 ease-out group-hover/btn:w-full" />
                          </span>
                          <MoveUpRight size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CresgrowServices;