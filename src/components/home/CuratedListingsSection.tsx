import React from 'react';
import { Link } from 'react-router-dom';
import glassPavilion from '../../images/The Glass Pavilion.jpg';
import skylinePenthouse from '../../images/Skyline Penthouse.jpg';
import desertOasis from '../../images/Desert Oasis.jpg';
import coastalRetreat from '../../images/Coastal Retreat.jpg';

const CuratedListingsSection: React.FC = () => {
    const propertyImages = [
        glassPavilion,
        skylinePenthouse,
        desertOasis,
        coastalRetreat
    ];

  return (
    <section className="bg-gray-200 py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
          <path d="M0 0h20v20H0z" fill="#1E40AF" opacity="0.05" />
        </svg>
      </div>

      <div className="max-w-[1280px] mx-auto px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 md:mb-16 text-center md:text-left">
          <div>
            <div className="font-space-mono text-xs md:text-sm text-[#1E40AF] uppercase tracking-widest mb-2 md:mb-4">Exclusive Selection</div>
            <h2 className="font-fraunces text-3xl md:text-5xl text-[#111827]">Curated Listings</h2>
          </div>

          <Link to="/properties" className="flex items-center gap-2 font-manrope font-bold text-[#1E40AF] hover:gap-4 transition-all text-sm md:text-base">
            View All Properties
            <span className="font-material-icons text-sm">arrow_forward</span>
          </Link>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-12 gap-6">

          {/* Large Featured Property */}
          <div className="col-span-12 md:col-span-8 rounded-2xl overflow-hidden shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1)] relative group">
            <div className="relative h-[350px] md:h-[500px]">
              <img 
                src={propertyImages[0]} 
                alt="The Glass Pavilion luxury villa in Montecito California" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="bg-[#1E40AF] inline-block px-3 py-1 rounded text-white font-manrope font-bold text-[10px] md:text-xs mb-3 md:mb-4">
                  FEATURED
                </div>
                <h3 className="font-fraunces text-2xl md:text-3xl text-white mb-1 md:mb-2">The Glass Pavilion</h3>
                <p className="font-manrope font-light text-white/80 text-sm md:text-base mb-3 md:mb-4">Montecito, California</p>
                <div className="border-t border-white/20 pt-4 flex items-center justify-between">
                  <span className="font-space-mono text-white text-sm md:text-base">$12,500,000</span>
                  <div className="flex items-center gap-4 md:gap-6 text-white/90">
                    <div className="flex items-center gap-1.5 md:gap-2">
                      <span className="font-material-icons text-xs md:text-sm">bed</span>
                      <span className="font-space-mono text-xs md:text-sm">6 Beds</span>
                    </div>
                    <div className="flex items-center gap-1.5 md:gap-2">
                      <span className="font-material-icons text-xs md:text-sm">square_foot</span>
                      <span className="font-space-mono text-xs md:text-sm">8,200 sqft</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Small Property Card */}
          <div className="col-span-12 md:col-span-4 rounded-2xl overflow-hidden shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1)] relative group">
            <div className="relative h-[300px] md:h-[500px]">
              <img 
                src={propertyImages[1]} 
                alt="Skyline Penthouse luxury apartment in New York NY" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-fraunces text-xl text-white mb-1">Skyline Penthouse</h3>
                <p className="font-manrope text-sm text-white/70 mb-3 text-xs md:text-sm">New York, NY</p>
                <span className="font-space-mono text-sm text-white">$8,950,000</span>
              </div>
            </div>
          </div>

          {/* Desert Oasis */}
          <div className="col-span-12 md:col-span-4 rounded-2xl overflow-hidden shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1)] aspect-[4/3] md:aspect-square">
            <div className="relative h-full group">
              <img 
                src={propertyImages[2]} 
                alt="Desert Oasis modern home in Joshua Tree CA" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-fraunces text-xl text-white mb-1">Desert Oasis</h3>
                <p className="font-manrope text-sm text-white/70 mb-3 text-xs md:text-sm">Joshua Tree, CA</p>
                <span className="font-space-mono text-sm text-white">$3,200,000</span>
              </div>
            </div>
          </div>

          {/* Coastal Retreat */}
          <div className="col-span-12 md:col-span-8 rounded-2xl overflow-hidden shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1)] relative group">
            <div className="relative h-[400px] md:h-[800px]">
              <img 
                src={propertyImages[3]} 
                alt="Coastal Retreat mansion in Malibu California" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="font-fraunces text-2xl md:text-4xl text-white mb-1 md:mb-2">Coastal Retreat</h3>
                <p className="font-manrope text-sm md:text-lg text-white/70 mb-4 md:mb-6">Malibu, California</p>
                <div className="border-t border-white/20 pt-4 md:pt-6 flex items-center justify-between">
                  <span className="font-space-mono text-white text-sm md:text-base">$15,000,000</span>
                  <button className="text-white bg-white/10 md:bg-transparent hover:bg-white/20 p-2 rounded-full transition-all">
                    <span className="font-material-icons text-xl md:text-2xl">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CuratedListingsSection;
