import React from 'react';
import { Link } from 'react-router-dom';

const CTASection: React.FC = () => {
  return (
    <section className="bg-[#1E40AF] py-24 relative overflow-hidden">
      {/* Background Pattern */}
        <img 
          src="/src/images/Abstract architectural texture with light and shadow.png" 
          alt="Background Texture"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
        />
        <div className="absolute top-0 left-1/4 w-96"/>

      <div className="max-w-[1280px] mx-auto px-6 md:px-8 text-center relative z-10">
        <h2 className="font-fraunces text-3xl md:text-5xl text-white mb-6">
          Ready to Find Your Dream Home?
        </h2>
        <p className="font-manrope font-light text-base md:text-xl text-white/90 mb-10 max-w-[680px] mx-auto">
          Join thousands of satisfied homeowners who found their perfect property with Buildora's AI-guided platform.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 overflow-hidden pb-4 md:pb-0">
          <Link to="/signup" className="w-full sm:w-auto bg-white text-[#1E3A8A] font-manrope font-bold text-sm md:text-lg px-10 py-3.5 md:py-4 rounded-xl shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1)] hover:shadow-2xl transition-all whitespace-nowrap text-center">
            Get Started
          </Link>
          <Link to="/contact" className="w-full sm:w-auto border-2 border-white text-white font-manrope font-bold text-sm md:text-lg px-10 py-3.5 md:py-4 rounded-xl hover:bg-white hover:text-[#1E3A8A] transition-all whitespace-nowrap text-center">
            Schedule a Demo
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
