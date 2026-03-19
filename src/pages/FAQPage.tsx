import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { useSEO } from '../hooks/useSEO';
import { Plus, Minus, Search, HelpCircle, MessageCircle, Phone } from 'lucide-react';

const FAQPage: React.FC = () => {
  useSEO({
    title: 'Frequently Asked Questions',
    description: 'Find answers to common questions about buying, selling, and investing in luxury real estate with Buildora.',
  });

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      category: 'Property Search',
      questions: [
        {
          q: 'How does Buildora find "hidden gems" and off-market listings?',
          a: 'Buildora utilizes advanced proprietary data aggregation that scrapes multiple live market sources beyond traditional MLS feeds, identifying properties just moments after they are listed or updated. This ensures you get early access to the most exclusive invitations.'
        },
        {
          q: 'Can I save my filtered search results and get alerts?',
          a: 'Absolutely. Every user can save multiple custom search profiles. You can choose to receive real-time, daily, or weekly notifications whenever a property matching your exact criteria enters the market.'
        },
        {
          q: 'Are the prices listed on your platform always up to date?',
          a: 'We synchronize our data with official listing sources every 15 minutes. While market changes happen rapidly, our platform provides one of the most accurate price-tracking experiences in the industry.'
        }
      ]
    },
    {
      category: 'Buying & Investing',
      questions: [
        {
          q: 'Does Buildora offer professional property valuation as part of the search?',
          a: 'Yes. Our platform provides AI-driven valuation insights based on historical neighborhood performance, future appreciation potential, and localized amenity trends to help you make informed investment decisions.'
        },
        {
          q: 'What is the process for scheduling a private viewing via the platform?',
          a: 'Once you find a property you love, you can click "Schedule a Viewing" on the property details page. Select your preferred date and time, and our concierge team will coordinate directly with the listing agent to confirm your private tour.'
        },
        {
          q: 'Does Buildora assist with international luxury property purchases?',
          a: 'While our core focus is on the US luxury market (specifically major cities like NYC, LA, Miami, and Chicago), our concierge service maintains partnerships with luxury brokerages globally to assist high-net-worth clients with cross-border acquisitions.'
        }
      ]
    },
    {
      category: 'Selling with Buildora',
      questions: [
        {
          q: 'How can I list my own luxury property on the Buildora platform?',
          a: 'You can use the "List Property" feature in your dashboard. Our team reviews every listing to ensure it meets our photography and presentation standards before it goes live to our curated community of qualified buyers.'
        },
        {
          q: 'What are the benefits of listing on Buildora vs. traditional portals?',
          a: 'Buildora provides targeted exposure to a highly-curated audience specifically seeking high-end residences. Our platform emphasizes "discovery over search," ensuring your home is presented to buyers whose lifestyles align with your property’s unique features.'
        }
      ]
    }
  ];

  const allQuestions = faqs.flatMap(f => f.questions);

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-[#1E40AF]  py-24 border-b border-[#F1F5F9]">
        <div className="max-w-[1280px] mx-auto px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#F0F9FF] rounded-full text-[#1E40AF] font-manrope font-bold text-xs uppercase tracking-widest mb-6">
            Help Center
          </div>
          <h1 className="font-fraunces text-6xl text-white mb-8">How can we help?</h1>
          
          {/* Hero Search */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-black opacity-50" />
            <input 
              type="text" 
              placeholder="Search for answers (e.g., 'buying process', 'scheduling tours')..."
              className="w-full bg-[#F1F5F9] border-0 rounded-[20px] pl-16 pr-8 py-5 font-manrope font-extralight text-lg shadow-sm focus:ring-4 focus:ring-[#1E40AF]/10 transition-all outline-none text-black"
            />
          </div>
        </div>
      </section>

      {/* FAQ Grid */}
      <section className="py-24">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1 hidden lg:block h-fit sticky top-32">
              <nav className="space-y-2">
                {faqs.map((group, idx) => (
                  <button 
                    key={idx}
                    className={`w-full text-left px-6 py-4 rounded-xl font-manrope font-medium transition-all ${
                      idx === 0 
                        ? 'bg-[#1E40AF] text-white shadow-lg' 
                        : 'bg-white border border-[#F1F5F9] text-[#64748B] hover:border-[#E0F2FE] hover:text-[#1E40AF]'
                    }`}
                  >
                    {group.category}
                  </button>
                ))}
              </nav>
              
              <div className="mt-8 bg-[#0F172A] p-6 rounded-2xl shadow-xl">
                <h4 className="font-syne font-bold text-white text-lg mb-4 leading-tight">Can't find an answer?</h4>
                <p className="font-manrope font-extralight text-xs text-white/60 mb-6 leading-relaxed">
                  Our concierge team is available 24/7 to assist with your specific inquiries.
                </p>
                <div className="space-y-3">
                  <a href="/contact" className="flex items-center gap-3 bg-white/5 hover:bg-white/10 p-3 rounded-lg text-white font-manrope text-xs transition-all border border-white/10">
                    <MessageCircle className="w-4 h-4 text-blue-400" />
                    Live Chat Support
                  </a>
                  <a href="tel:+13055550123" className="flex items-center gap-3 bg-white/5 hover:bg-white/10 p-3 rounded-lg text-white font-manrope text-xs transition-all border border-white/10">
                    <Phone className="w-4 h-4 text-blue-400" />
                    +1 (305) 555-0123
                  </a>
                </div>
              </div>
            </div>

            {/* Accordion List */}
            <div className="lg:col-span-3">
              <div className="space-y-6">
                {faqs.map((group) => (
                  <div key={group.category} className="mb-12 last:mb-0">
                    <h3 className="font-fraunces text-2xl text-[#0F172A] mb-6 flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-[#1E40AF] rounded-full" />
                      {group.category}
                    </h3>
                    <div className="space-y-4">
                      {group.questions.map((faq, idx) => {
                        const uniqueIdx = allQuestions.indexOf(faq);
                        const isOpened = openIndex === uniqueIdx;
                        return (
                          <div 
                            key={idx} 
                            className={`bg-white border transition-all duration-300 rounded-[20px] overflow-hidden ${
                              isOpened ? 'border-[#1E40AF] shadow-xl ring-4 ring-blue-50' : 'border-[#F1F5F9] hover:border-[#E0F2FE]'
                            }`}
                          >
                            <button
                              onClick={() => setOpenIndex(isOpened ? null : uniqueIdx)}
                              className="w-full text-left px-8 py-6 flex items-center justify-between group"
                            >
                              <span className={`font-syne font-bold text-lg leading-tight transition-colors ${
                                isOpened ? 'text-[#1E40AF]' : 'text-[#0F172A] group-hover:text-[#1E40AF]'
                              }`}>
                                {faq.q}
                              </span>
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                                isOpened ? 'bg-[#1E40AF] text-white rotate-180' : 'bg-[#F1F5F9] text-[#64748B] group-hover:bg-[#E0F2FE]'
                              }`}>
                                {isOpened ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                              </div>
                            </button>
                            <div className={`transition-all duration-500 ease-in-out px-8 ${
                              isOpened ? 'max-h-[300px] pb-8 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
                            }`}>
                              <p className="font-manrope font-extralight text-[#64748B] leading-relaxed text-base border-t border-[#F1F5F9] pt-6">
                                {faq.a}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="py-12 bg-white">
        <div className="max-w-[1280px] mx-auto px-4">
          <div className="bg-[#1E40AF] rounded-[40px] p-8 md:p-12 text-center relative overflow-hidden group">
            <HelpCircle className="w-24 h-24 text-white/10 absolute -top-4 -left-4 rotate-12 group-hover:scale-110 transition-transform duration-700" />
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="font-fraunces text-4xl md:text-5xl text-white mb-6">Still have any questions?</h2>
              <p className="font-manrope font-light text-xl text-white/80 mb-10 leading-relaxed">
                If you can't find an answer to your question in our FAQ, you can always contact our professional support team. We will get back to you shortly.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <a 
                  href="/contact" 
                  className="bg-white text-[#1E40AF] font-manrope font-bold text-lg px-6 py-3 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all inline-block"
                >
                  Contact Support
                </a>
                <a 
                  href="mailto:hello@buildora.com" 
                  className="border-2 border-white/30 text-white font-manrope font-bold text-lg px-6 py-3 rounded-2xl hover:bg-white/10 transition-all inline-block"
                >
                  Email Us
                </a>
              </div>
            </div>

            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQPage;
