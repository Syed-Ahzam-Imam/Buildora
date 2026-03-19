import React, { useState } from 'react';

const NewsletterBanner: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    // TODO: Submit to backend
    setEmail('');
  };

  return (
    <section className="bg-[#1E40AF] py-12 md:py-16">
      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          {/* Left - Text Content */}
          <div className="flex-1 text-white">
            <h1 className="font-syne text-white font-bold text-2xl md:text-3xl mb-3 leading-tight">
              Latest Assistance? Reach Us!
            </h1>
            <p className="font-manrope font-extralight text-base md:text-lg opacity-90 max-w-[500px] mx-auto lg:mx-0">
              Sign up for our newsletter to get the latest listings, tips, and exclusive offers.
            </p>
          </div>

          {/* Right - Email Form */}
          <div className="flex-1 max-w-[500px] w-full">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full sm:flex-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-5 py-3 md:py-3.5 font-manrope font-extralight text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-white/40 transition-colors"
                required
              />
              <button
                type="submit"
                className="w-full sm:w-auto bg-white hover:bg-[#F2EFE9] text-[#1E40AF] font-manrope font-bold text-sm md:text-base px-8 py-3 md:py-3.5 rounded-xl transition-all shadow-lg hover:shadow-xl whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="font-manrope font-extralight text-[10px] md:text-xs text-white/70 mt-3 sm:ml-1 text-center sm:text-left">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterBanner;
