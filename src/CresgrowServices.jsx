import React from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, Smartphone, Cloud, Code2, 
  PenTool, Fingerprint, 
  TrendingUp, Megaphone, Zap, MoveUpRight,
  Target, Search, Users, Video, Bot,
  Layers, Mail, Palette, MessageSquare
} from 'lucide-react';

const servicesData = [
  {
    category: "Advertising",
    services: [
      {
        title: "Paid Social",
        desc: "Reach your ideal audience with targeted campaigns across Meta, TikTok, and more, built to drive measurable results.",
        icon: <Target strokeWidth={1} size={40} />
      },
      {
        title: "Google Advertising",
        desc: "Capture high-intent customers exactly when they're looking for your solution through paid search and YouTube campaigns.",
        icon: <Search strokeWidth={1} size={40} />
      },
      {
        title: "Influencer Advertising",
        desc: "Build instant credibility and expand your market reach through authentic partnerships with trusted creators.",
        icon: <Users strokeWidth={1} size={40} />
      }
    ]
  },
  {
    category: "Ad Creation",
    services: [
      {
        title: "Marketing Design",
        desc: "Professional flyers, posters, banners, advertisements, event materials, and social media creatives impossible to ignore.",
        icon: <PenTool strokeWidth={1} size={40} />
      },
      {
        title: "Motion Graphic Design",
        desc: "Bring your message and brand narrative to life with eye-catching, high-production animated visuals.",
        icon: <Zap strokeWidth={1} size={40} />
      },
      {
        title: "Human UGC Ads",
        desc: "Real creator-driven content that builds deep trust, cuts through noise, and encourages immediate customer action.",
        icon: <Video strokeWidth={1} size={40} />
      },
      {
        title: "AI UGC Ads",
        desc: "Authentic-looking AI-generated video assets engineered to stop the scroll and rapidly scale your acquisition loops.",
        icon: <Bot strokeWidth={1} size={40} />
      }
    ]
  },
  {
    category: "Web Solutions",
    services: [
      {
        title: "Full Website Development",
        desc: "A high-performance website explicitly designed to build trust, generate qualified leads, and support exponential business growth.",
        icon: <Globe strokeWidth={1} size={40} />
      },
      {
        title: "Landing Pages",
        desc: "Purpose-built conversion engines engineered to turn raw click traffic into high-value inquiries, sign-ups, and direct sales.",
        icon: <Layers strokeWidth={1} size={40} />
      }
    ]
  },
  {
    category: "Growth Marketing",
    services: [
      {
        title: "SEO",
        desc: "Advanced search positioning strategies that help the right customers find your business organically when they need you most.",
        icon: <TrendingUp strokeWidth={1} size={40} />
      },
      {
        title: "Email Marketing",
        desc: "Turn incoming leads into fiercely loyal brand advocates with intelligent automated email sequences and retention funnels.",
        icon: <Mail strokeWidth={1} size={40} />
      },
      {
        title: "Influencer Marketing",
        desc: "Strategic long-term collaborations with industry creators to expand your ecosystem and drive sustainable performance results.",
        icon: <Megaphone strokeWidth={1} size={40} />
      }
    ]
  },
  {
    category: "Content & Branding",
    services: [
      {
        title: "Content Strategy",
        desc: "Data-driven roadmaps mapping out exactly what to post, when to publish, and why it consistently drives revenue results.",
        icon: <Code2 strokeWidth={1} size={40} />
      },
      {
        title: "Content Creation",
        desc: "High-quality, immersive multi-format content that captures attention, retains interest, and keeps your audience deeply engaged.",
        icon: <MessageSquare strokeWidth={1} size={40} />
      },
      {
        title: "Graphic Design",
        desc: "Cohesive visual systems and professional assets that make your brand instantly recognizable and memorable.",
        icon: <Palette strokeWidth={1} size={40} />
      }
    ]
  },
  {
    category: "Social Media Growth",
    services: [
      {
        title: "Organic Social Media Marketing",
        desc: "Grow your brand presence organically with strategic content frameworks that build authentic relationships over time.",
        icon: <Fingerprint strokeWidth={1} size={40} />
      },
      {
        title: "Social Media Management",
        desc: "Stay active, consistent, and culturally relevant across all channels without spending your internal team's precious hours.",
        icon: <Smartphone strokeWidth={1} size={40} />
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
                    Phase {index < 9 ? `0${index + 1}` : index + 1}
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