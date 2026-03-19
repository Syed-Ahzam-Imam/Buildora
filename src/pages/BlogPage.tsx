import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { useSEO } from '../hooks/useSEO';
import { Calendar, User, ArrowRight, Search } from 'lucide-react';

const BlogPage: React.FC = () => {
  useSEO({
    title: 'Blog & Insights',
    description: 'Stay updated with the latest trends in luxury real estate, market insights, and home design from Buildora.',
  });

  const posts = [
    {
      id: 1,
      title: 'The Future of Sustainable Luxury Real Estate',
      category: 'Market Trends',
      date: 'March 15, 2026',
      author: 'David Chen',
      image: 'https://images.unsplash.com/photo-1752630006121-f99e0e8c8d58?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VGhlJTIwRnV0dXJlJTIwb2YlMjBTdXN0YWluYWJsZSUyMEx1eHVyeSUyMFJlYWwlMjBFc3RhdHxlbnwwfHwwfHx8MA%3D%3D',
      excerpt: 'Discover how eco-friendly architecture is redefining the high-end property market and why sustainability is the new must-have luxury.'
    },
    {
      id: 2,
      title: 'Top 10 Locations for Coastal Investment in 2026',
      category: 'Investment',
      date: 'March 10, 2026',
      author: 'Sarah Jenkins',
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800',
      excerpt: 'From South Beach to Santa Monica, we analyze the coastal markets showing the highest growth potential this year.'
    },
    {
      id: 3,
      title: 'Modern Minimalism: Designing Your New Penthouse',
      category: 'Interior Design',
      date: 'March 5, 2026',
      author: 'Elena Rossi',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
      excerpt: 'Expert tips on creating a sophisticated, minimalist living space that maximizes floor-to-ceiling views and natural light.'
    },
    {
      id: 4,
      title: 'Why AI-Guided Search is Changing Property Discovery',
      category: 'Technology',
      date: 'February 28, 2026',
      author: 'Michael Brooks',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
      excerpt: 'How machine learning algorithms are helping buyers find "hidden gem" listings that traditional search filters miss.'
    },
    {
      id: 5,
      title: 'Mastering the Luxury Home Negotiation',
      category: 'Buying Guide',
      date: 'February 20, 2026',
      author: 'Robert Sterling',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800',
      excerpt: 'A comprehensive guide for high-net-worth buyers on navigating complex real estate transactions with confidence.'
    },
    {
      id: 6,
      title: 'The Rise of Smart Home Ecosystems in New Construction',
      category: 'Technology',
      date: 'February 12, 2026',
      author: 'James Wu',
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800',
      excerpt: 'From biometrics to fully automated climate control, see the tech integrated into the latest luxury developments.'
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-[#1E40AF] py-24 relative overflow-hidden">
        {/* Abstract Pattern Overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 L100 0 L100 100 Z" fill="white" />
          </svg>
        </div>

        <div className="max-w-[1280px] mx-auto px-8 relative z-10 text-center">
          <h1 className="font-fraunces text-6xl text-white mb-6">Blog & Insights</h1>
          <p className="font-manrope font-light text-xl text-white/90 max-w-2xl mx-auto mb-10">
            Expert perspectives on the luxury real estate market, investment strategies, and lifestyle design.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#1E40AF] transition-colors" />
            <input 
              type="text" 
              placeholder="Search articles, categories, or authors..."
              className="w-full bg-white border-0 rounded-xl pl-12 pr-4 py-4 font-manrope font-extralight text-sm shadow-xl focus:ring-2 focus:ring-white/20 transition-all outline-none"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-[1280px] mx-auto px-8">
          {/* Categories Filter */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            {['All', 'Market Trends', 'Investment', 'Interior Design', 'Technology', 'Buying Guide'].map((cat) => (
              <button 
                key={cat}
                className={`px-6 py-2 rounded-full font-manrope text-sm transition-all ${
                  cat === 'All' 
                    ? 'bg-[#1E40AF] text-white shadow-lg' 
                    : 'bg-white text-[#4B5563] hover:bg-[#E0F2FE] hover:text-[#1E40AF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {posts.map((post) => (
              <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-[#F1F5F9]">
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#1E40AF] text-white font-manrope text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-4 font-manrope text-xs text-[#94A3B8]">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {post.author}
                    </span>
                  </div>

                  <h3 className="font-syne font-bold text-xl text-[#0F172A] mb-4 group-hover:text-[#1E40AF] transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="font-manrope font-extralight text-sm text-[#64748B] mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <button className="flex items-center gap-2 font-manrope font-bold text-sm text-[#1E40AF] group/btn">
                    Read More 
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-20 flex justify-center items-center gap-2">
            {[1, 2, 3].map((num) => (
              <button 
                key={num}
                className={`w-10 h-10 rounded-lg font-space-mono text-sm transition-all ${
                  num === 1 
                    ? 'bg-[#1E40AF] text-white shadow-lg' 
                    : 'bg-white text-[#4B5563] hover:bg-[#E0F2FE]'
                }`}
              >
                {num}
              </button>
            ))}
            <button className="w-10 h-10 rounded-lg bg-white text-[#4B5563] hover:bg-[#E0F2FE] flex items-center justify-center">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 bg-white border-t border-[#F1F5F9]">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="bg-[#0F172A] rounded-[32px] p-12 md:p-20 relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-fraunces text-4xl text-white mb-4">Join our Insights community</h2>
                <p className="font-manrope font-light text-lg text-white/70">
                  Stay ahead of the curve with exclusive market data and new property previews delivered weekly.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="name@email.com"
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-6 py-4 font-manrope font-extralight text-white focus:outline-none focus:border-white/30 transition-colors"
                />
                <button className="bg-white text-[#0F172A] font-manrope font-bold px-8 py-4 rounded-xl hover:bg-[#E0F2FE] transition-colors whitespace-nowrap">
                  Subscribe Now
                </button>
              </div>
            </div>
            
            {/* Design Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#1E40AF] blur-[120px] opacity-20" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 blur-[120px] opacity-10" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPage;
