import React from 'react';
import { motion } from 'framer-motion';
import { certifications } from '../../data/portfolioData';


const Certifications = () => {
  return (

    <div id="certifications" className="py-32 bg-black/40 relative overflow-hidden">
      {/* Premium Spotlight Background */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-20 left-1/4 w-[60%] h-[60%] bg-[radial-gradient(ellipse_at_center,rgba(21,209,233,0.15)_0%,transparent_70%)] animate-spotlight-pan mix-blend-screen opacity-70"></div>
        <div className="absolute bottom-0 right-1/4 w-[60%] h-[60%] bg-[radial-gradient(ellipse_at_center,rgba(251,151,24,0.15)_0%,transparent_70%)] animate-spotlight-pan mix-blend-screen opacity-70" style={{ animationDelay: '3s', animationDirection: 'reverse' }}></div>
      </div>


      {/* For Heading */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-sm font-bold text-[#fb9718] uppercase tracking-[0.2em] mb-4"
          >
            Achievements
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-4xl md:text-5xl text-white lg:text-6xl font-extrabold tracking-tight"
          >
            Licenses & <span className="text-transparent bg-clip-text bg-linear-to-r from-[#fb9718] to-[#15d1e9] font-elsie font-black pr-2">Certifications</span>
          </motion.h3>
        </div>


        {/* for Certification Cards */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="p-8 rounded-3xl bg-white/[0.03]  border border-white/5 hover:border-[#15d1e9]/30 hover:shadow-[0_0_30px_rgba(21,209,233,0.15)] hover:-translate-y-2 transition duration-75 ease-out group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-linear-to-br from-[#15d1e9]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-75 ease-out z-0 pointer-events-none"></div>
              {/* for Icon & Title */}
              <div className="relative z-10">
                {/* Upper Section */}
                <div className="flex items-center gap-4 mb-6">
                  {/* for Icon */}
                  <div className="w-12 h-12 rounded-full bg-[#15d1e9]/10 flex items-center justify-center text-[#15d1e9] group-hover:scale-110 group-hover:bg-[#15d1e9] group-hover:text-black transition duration-75 ease-out shadow-[0_0_15px_rgba(21,209,233,0.2)] group-hover:shadow-[0_0_20px_rgba(21,209,233,0.5)]">
                    <cert.Icon size={24} />
                  </div>
                  <div>
                    {/* Title */}
                    <h4 className="text-xl font-bold text-white group-hover:text-[#15d1e9] transition-colors duration-75 ease-out">{cert.title}</h4>
                    {/* Issuer Name */}
                    <p className="text-sm text-[#978580]">{cert.issuer}</p>
                  </div>
                </div>
                {/* Middle Section */}
                {/* for description */}
                <p className="text-[#978580] text-sm leading-relaxed mb-4">
                  {cert.description}
                </p>
                {/* Bottom Section */}
                {/* for Issue Date */}
                <div className="text-xs font-semibold uppercase tracking-wider text-white/50">
                  Issued: {cert.date}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Certifications;