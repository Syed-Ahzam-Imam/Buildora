import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import happyHomeowner1 from '../../images/Happy Homeowners_1.jpg';
import happyHomeowner2 from '../../images/Happy Homeowners_2.jpg';
import happyHomeowner3 from '../../images/Team section.jpg';
import rightFeatureCard from '../../images/Right side feature card.jpg';

const HeroSection: React.FC = () => {
  const propertyImages = [
    happyHomeowner1,
    happyHomeowner2,
    happyHomeowner3,
    rightFeatureCard, 
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const }
    }
  };

  return (
    <section className="relative bg-[#F0F9FF] pt-12 pb-24 overflow-hidden">
        {/* Background decorative blurs */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 20, 0],
            y: [0, -20, 0],
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut" as const
          }}
          className="absolute right-0 top-14 w-64 h-64 bg-[rgba(30,64,175,0.1)] rounded-full blur-[32px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -30, 0], 
            y: [0, 30, 0],
          }}
          transition={{ 
            duration: 10,
            delay: 1,
            repeat: Infinity,
            ease: "easeInOut" as const
          }}
          className="absolute left-[738px] bottom-22 w-64 h-64 bg-[rgba(30,64,175,0.1)] rounded-full blur-[32px]" 
        />

        <div className="max-w-[1280px] mx-auto px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-center lg:text-left"
            >
              {/* Badge */}
              <motion.div variants={itemVariants} className="inline-flex items-center gap-3 bg-[rgba(30,64,175,0.1)] border border-[rgba(30,64,175,0.2)] rounded-full px-4 py-2 mb-4 mx-auto lg:mx-0">
                <div className="w-2 h-2 bg-[#1E40AF] rounded-full" />
                <span className="font-manrope font-bold text-xs text-[#1E40AF] uppercase tracking-wider text-[10px] md:text-xs">
                  AI-Powered Real Estate
                </span>
              </motion.div>

              {/* Heading */}
              <motion.h1 variants={itemVariants} className="font-fraunces text-4xl md:text-[56px] lg:text-[70px] leading-[1.1] text-[#111827] mb-8">
                Discover Your<br />
                <span className="italic text-[#1E40AF]">Dream Home</span> with<br />
                AI Intelligence
              </motion.h1>

              {/* Description */}
              <motion.p variants={itemVariants} className="font-manrope font-light text-base md:text-xl leading-relaxed text-[#4b5563] mb-12 max-w-[676px] mx-auto lg:mx-0">
                Experience the future of real estate. Our proprietary AI curates the market's
                finest listings tailored specifically to your lifestyle, removing the noise from
                your property search.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10 overflow-hidden pb-4 lg:pb-0">
                <Link to="/properties" className="w-full sm:w-auto bg-[#1E40AF] text-white font-manrope font-bold text-sm md:text-lg px-8 py-3.5 md:py-4 rounded-xl shadow-[0px_10px_15px_-3px_rgba(30,64,175,0.25),0px_4px_6px_-4px_rgba(30,64,175,0.25)] hover:bg-[#1E3A8A] transition-all hover:shadow-xl flex items-center justify-center whitespace-nowrap">
                  Explore Properties
                  <span className="font-material-icons text-sm ml-2">arrow_forward</span>
                </Link>
                <Link to="/contact" className="w-full sm:w-auto border-2 border-[#d1d5db] text-[#374151] font-manrope font-bold text-sm md:text-lg px-8 py-3.5 md:py-4 rounded-xl hover:border-[#1E40AF] hover:text-[#1E40AF] transition-all flex items-center justify-center whitespace-nowrap">
                  <span className="font-material-icons text-xl md:text-2xl text-[#1E40AF] mr-2">contact_support</span>
                  Contact Us
                </Link>
              </motion.div>

              {/* Social Proof */}
              <motion.div variants={itemVariants} className="flex items-center justify-center lg:justify-start gap-4">
                <div className="flex -space-x-2">
                  <img src={propertyImages[0]} alt="" className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-[#f8f6f6] object-cover" />
                  <img src={propertyImages[1]} alt="" className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-[#f8f6f6] object-cover" />
                  <img src={propertyImages[2]} alt="" className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-[#f8f6f6] object-cover" />
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-[#111827] rounded-full border-2 border-[#f8f6f6] flex items-center justify-center">
                    <span className="font-manrope font-bold text-[10px] md:text-xs text-white">+2k</span>
                  </div>
                </div>
                <span className="font-manrope text-xs md:text-sm text-[#6b7280]">
                  Join 2,000+ happy homeowners
                </span>
              </motion.div>
            </motion.div>

            <div className="relative mt-8 lg:mt-0">
              <div className="rounded-2xl overflow-hidden shadow-[0px_25px_50px_-12px_#e5e7eb]">
                <div className="relative h-[400px] md:h-[625px]">
                  <img
                    src={propertyImages[3]}
                    alt="Villa Serenity"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Property Info Overlay */}
                  <div className="absolute bottom-6 left-6 right-6 backdrop-blur-md bg-white/90 border border-white/20 rounded-xl p-4 shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1)]">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-fraunces font-bold text-lg text-[#111827] mb-1">Villa Serenity</h3>
                        <p className="font-space-mono text-xs text-[#6b7280] uppercase tracking-wide">Beverly Hills, CA</p>
                      </div>
                    <div className="bg-[rgba(30,64,175,0.1)] px-2 py-1 rounded">
                      <span className="font-manrope font-bold text-xs text-[#1E40AF]">AI MATCH: 98%</span>
                    </div>
                    </div>
                    <div className="border-t border-[#e5e7eb] pt-3 flex items-center justify-between">
                      <span className="font-space-mono text-sm text-[#4b5563]">$4,250,000</span>
                      <div className="flex items-center gap-4 text-[#4b5563]">
                        <div className="flex items-center gap-1">
                          <span className="font-material-icons text-xs">bed</span>
                          <span className="font-manrope text-sm">4</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="font-material-icons text-xs">shower</span>
                          <span className="font-manrope text-sm">3.5</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
};

export default HeroSection;
