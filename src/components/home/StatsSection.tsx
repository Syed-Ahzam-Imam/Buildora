import React from 'react';

const StatsSection: React.FC = () => {
  return (
    <section className="bg-blue-100 border-y border-[rgba(30,64,175,0.05)] py-12">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-[rgba(30,64,175,0.1)]">
          <div className="text-center px-4">
            <div className="font-space-mono font-bold text-2xl md:text-4xl text-[#1E40AF] mb-1 md:mb-2">2,450+</div>
            <div className="font-syne font-medium text-[10px] md:text-sm text-[#6b7280] uppercase tracking-wider">Properties Sold</div>
          </div>
          <div className="text-center px-4 border-l md:border-l-0 border-[rgba(30,64,175,0.1)]">
            <div className="font-space-mono font-bold text-2xl md:text-4xl text-[#1E40AF] mb-1 md:mb-2">98%</div>
            <div className="font-syne font-medium text-[10px] md:text-sm text-[#6b7280] uppercase tracking-wider">Client Satisfaction</div>
          </div>
          <div className="text-center px-4 border-t md:border-t-0 md:border-l border-[rgba(30,64,175,0.1)] pt-8 md:pt-0">
            <div className="font-space-mono font-bold text-2xl md:text-4xl text-[#1E40AF] mb-1 md:mb-2">150+</div>
            <div className="font-syne font-medium text-[10px] md:text-sm text-[#6b7280] uppercase tracking-wider">Cities Covered</div>
          </div>
          <div className="text-center px-4 border-t border-l md:border-t-0 md:border-l border-[rgba(30,64,175,0.1)] pt-8 md:pt-0">
            <div className="font-space-mono font-bold text-2xl md:text-4xl text-[#1E40AF] mb-1 md:mb-2">$1.2B</div>
            <div className="font-syne font-medium text-[10px] md:text-sm text-[#6b7280] uppercase tracking-wider">Market Value</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
