import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageSquare } from 'lucide-react';

const CresgrowContact = () => {
  const smoothEase = [0.22, 1, 0.36, 1];

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: smoothEase } }
  };

  return (
    <section id="contact" className="relative w-full bg-white text-slate-900 py-32 sm:py-40 font-sans selection:bg-[#007B4A] selection:text-white">
      <div className="max-w-[90rem] mx-auto px-6 md:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Left Column: Contact Details */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            className="lg:col-span-5 flex flex-col"
          >
            <motion.h2 
              variants={fadeUpVariant}
              className="font-serif font-semibold tracking-tight text-slate-900 leading-[1.1] mb-12"
              style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)' }}
            >
              Get in touch.
            </motion.h2>

            <div className="flex flex-col gap-8 border-t border-slate-200 pt-8">
              
              {/* Address */}
              <motion.div variants={fadeUpVariant} className="flex gap-6 group">
                <MapPin className="text-slate-300 group-hover:text-[#007B4A] transition-colors shrink-0" strokeWidth={1.5} size={28} />
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2">Office</h4>
                  <p className="text-lg font-medium text-slate-700">Innovation Hub<br />Jos, Plateau State<br />Nigeria</p>
                </div>
              </motion.div>

              {/* Email */}
              <motion.div variants={fadeUpVariant} className="flex gap-6 group">
                <Mail className="text-slate-300 group-hover:text-[#007B4A] transition-colors shrink-0" strokeWidth={1.5} size={28} />
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2">Email</h4>
                  <a href="mailto:hello@cresgrow.com" className="text-lg font-medium text-slate-700 hover:text-[#007B4A] transition-colors">
                    hello@cresgrow.com
                  </a>
                </div>
              </motion.div>

              {/* Phone & WhatsApp */}
              <motion.div variants={fadeUpVariant} className="flex gap-6 group">
                <Phone className="text-slate-300 group-hover:text-[#007B4A] transition-colors shrink-0" strokeWidth={1.5} size={28} />
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2">Direct Line / WhatsApp</h4>
                  <a href="tel:+234000000000" className="text-lg font-medium text-slate-700 hover:text-[#007B4A] transition-colors">
                    +234 (0) 000 000 0000
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Form */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="lg:col-span-7 flex flex-col pt-4"
          >
            <form className="flex flex-col gap-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div className="relative">
                  <input type="text" id="name" placeholder="Full Name" required
                    className="w-full bg-transparent border-b border-slate-300 py-3 text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 transition-colors rounded-none"
                  />
                </div>
                <div className="relative">
                  <input type="email" id="email" placeholder="Email Address" required
                    className="w-full bg-transparent border-b border-slate-300 py-3 text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 transition-colors rounded-none"
                  />
                </div>
              </div>
              
              <div className="relative">
                <input type="text" id="subject" placeholder="What are we building?" required
                  className="w-full bg-transparent border-b border-slate-300 py-3 text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 transition-colors rounded-none"
                />
              </div>

              <div className="relative">
                <textarea id="message" placeholder="Project Details" rows={4} required
                  className="w-full bg-transparent border-b border-slate-300 py-3 text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 transition-colors resize-none rounded-none"
                ></textarea>
              </div>

              <button type="submit" className="self-start px-12 py-5 bg-slate-900 text-white text-sm uppercase tracking-widest font-bold hover:bg-[#007B4A] transition-colors duration-300 mt-4">
                Submit Inquiry
              </button>
            </form>
          </motion.div>

        </div>

        {/* Grayscale Embedded Map */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUpVariant}
          className="w-full h-[400px] mt-24 border border-slate-200 overflow-hidden relative"
        >
          {/* Note: In production, replace this src with your actual Google Maps embed URL */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126131.76566810969!2d8.814343!3d9.9284915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1053738099684347%3A0xc3c94294c502da2a!2sJos%2C%20Plateau%2C%20Nigeria!5e0!3m2!1sen!2sus!4v1715000000000!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: 'grayscale(100%) contrast(120%) opacity(0.8)' }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default CresgrowContact;