import React from 'react';

const ProcessSection: React.FC = () => {
  return (
    <section className="bg-[#F8FAFC] py-24">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left - Sticky Content */}
          <div className="lg:col-span-4 text-center lg:text-left">
            <div className="lg:sticky lg:top-24">
              <div className="font-space-mono text-xs md:text-sm text-[#1E40AF] uppercase tracking-widest mb-4 md:mb-6">Process</div>
              <h2 className="font-fraunces text-3xl md:text-5xl text-[#111827] mb-6 leading-tight">
                The Path to Your<br className="hidden md:block" />
                <span className="italic text-[#1E40AF]">New Beginning</span>
              </h2>
              <p className="font-manrope font-light text-base md:text-lg text-[#4b5563] mb-8 leading-relaxed max-w-[400px] mx-auto lg:mx-0">
                We've simplified the complex journey of buying a home into four seamless, AI-
                assisted steps.
              </p>
              <button className="bg-[#111827] text-white font-manrope font-bold text-sm md:text-base px-8 py-3 rounded-lg shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1)] hover:bg-[#1f2937] transition-all">
                Start Your Journey
              </button>
            </div>
          </div>

          {/* Right - Process Steps */}
          <div className="lg:col-span-8 space-y-12">
            {/* Step 1 */}
            <div className="group">
              <div className="flex flex-col md:flex-row gap-4 md:gap-6 text-center md:text-left items-center md:items-start">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 md:w-12 md:h-12 border border-[#d1d5db] rounded-full flex items-center justify-center group-hover:border-[#1E40AF] transition-colors">
                    <span className="font-space-mono font-bold text-base md:text-lg text-[#9ca3af] group-hover:text-[#1E40AF] transition-colors">01</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-syne font-bold text-xl md:text-2xl text-[#111827] mb-2 md:mb-3">Profile Analysis</h3>
                  <p className="font-manrope text-sm md:text-base text-[#4b5563] leading-relaxed">
                    Our AI deep-dives into your preferences, lifestyle needs, and financial goals to build a comprehensive
                    buyer profile.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="group">
              <div className="flex flex-col md:flex-row gap-4 md:gap-6 text-center md:text-left items-center md:items-start">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 md:w-12 md:h-12 border border-[#d1d5db] rounded-full flex items-center justify-center group-hover:border-[#1E40AF] transition-colors">
                    <span className="font-space-mono font-bold text-base md:text-lg text-[#9ca3af] group-hover:text-[#1E40AF] transition-colors">02</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-syne font-bold text-xl md:text-2xl text-[#111827] mb-2 md:mb-3">Smart Matching</h3>
                  <p className="font-manrope text-sm md:text-base text-[#4b5563] leading-relaxed">
                    Algorithms scan thousands of listings to find properties that align with your unique criteria, filtering out
                    the noise.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="group">
              <div className="flex flex-col md:flex-row gap-4 md:gap-6 text-center md:text-left items-center md:items-start">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 md:w-12 md:h-12 border border-[#d1d5db] rounded-full flex items-center justify-center group-hover:border-[#1E40AF] transition-colors">
                    <span className="font-space-mono font-bold text-base md:text-lg text-[#9ca3af] group-hover:text-[#1E40AF] transition-colors">03</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-syne font-bold text-xl md:text-2xl text-[#111827] mb-2 md:mb-3">Virtual Tours & Insights</h3>
                  <p className="font-manrope text-sm md:text-base text-[#4b5563] leading-relaxed">
                    Experience homes remotely with immersive 3D tours and receive detailed neighborhood analytics
                    reports.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="group">
              <div className="flex flex-col md:flex-row gap-4 md:gap-6 text-center md:text-left items-center md:items-start">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 md:w-12 md:h-12 border border-[#d1d5db] rounded-full flex items-center justify-center group-hover:border-[#1E40AF] transition-colors">
                    <span className="font-space-mono font-bold text-base md:text-lg text-[#9ca3af] group-hover:text-[#1E40AF] transition-colors">04</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-syne font-bold text-xl md:text-2xl text-[#111827] mb-2 md:mb-3">Seamless Closing</h3>
                  <p className="font-manrope text-sm md:text-base text-[#4b5563] leading-relaxed">
                    From offer to keys, our digital platform handles paperwork, negotiations, and closing logistics
                    effortlessly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
