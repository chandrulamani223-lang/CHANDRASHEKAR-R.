import React from 'react';
import { useApp } from '../context/AppContext';
import { Search, Sparkles, Sprout, GraduationCap, Briefcase, FileText, Calculator, ShieldCheck } from 'lucide-react';

export const Hero: React.FC = () => {
  const { searchQuery, setSearchQuery, setActiveTab, t } = useApp();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    // Scroll down to services or search results
    const resultsElement = document.getElementById('platform-services-grid');
    if (resultsElement) {
      resultsElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickCategories = [
    { id: 'farmer', label: 'Farmer Tools', icon: Sprout, count: '4 Tools' },
    { id: 'schemes', label: 'Govt Schemes', icon: FileText, count: '6 Verified' },
    { id: 'education', label: 'Scholarships', icon: GraduationCap, count: '10+ Portals' },
    { id: 'jobs', label: 'Employment', icon: Briefcase, count: 'Central & State' },
    { id: 'calculators', label: 'Daily Tools', icon: Calculator, count: '7 Calculators' },
    { id: 'ai', label: 'AI Assistant', icon: Sparkles, count: '24/7 Multilingual' },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-950 text-white pt-10 pb-16 lg:pt-16 lg:pb-20">
      {/* Subtle organic sky-blue and emerald ambient gradients */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          
          {/* Left Column: Proposition, Value, Search, Kicker */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Unboxed Metadata Kicker (Anti-slop zero pill discipline) */}
            <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-emerald-400 mb-4">
              <span>Public Service Initiative</span>
              <span aria-hidden="true">·</span>
              <span>Founded by Chandru Lamani</span>
              <span aria-hidden="true">·</span>
              <span>Karnataka & All India</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15] text-balance mb-5">
              Your Village. Your Future.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400">
                Your Digital World.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              Connecting people, empowering villages, and making essential digital services, verified government schemes, farming tools, and education accessible to every citizen.
            </p>

            {/* AI-Powered Universal Search Bar */}
            <form onSubmit={handleSearchSubmit} className="mb-6">
              <div className="relative flex items-center shadow-2xl rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 focus-within:border-emerald-400 focus-within:bg-white/15 transition-all">
                <div className="pl-4 text-emerald-400">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full py-4 pl-3 pr-28 bg-transparent text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-2 px-4 py-2 text-xs sm:text-sm font-semibold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-colors whitespace-nowrap"
                >
                  Search
                </button>
              </div>
              {searchQuery && (
                <div className="flex items-center justify-between text-xs text-slate-400 mt-2 px-2">
                  <span>Filtering content live for: <strong className="text-white">"{searchQuery}"</strong></span>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-emerald-400 hover:underline"
                  >
                    Clear filter
                  </button>
                </div>
              )}
            </form>

            {/* Quick action triggers */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setActiveTab('ai')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 hover:from-emerald-400 hover:to-sky-400 text-white text-xs font-semibold shadow-md transition-transform active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                Ask SMARTVILLAGE AI
              </button>
              <button
                onClick={() => setActiveTab('schemes')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-medium transition-colors"
              >
                Explore Govt Schemes
              </button>
              <button
                onClick={() => setActiveTab('farmer')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-medium transition-colors"
              >
                Farmer Centre
              </button>
            </div>

          </div>

          {/* Right Column: Hero Visual Asset */}
          <div className="lg:col-span-5 relative flex items-center">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px] rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
              <img
                src="/src/assets/images/hero_smart_village_agriculture_1793879494852.jpg"
                alt="Vibrant modern Indian agricultural village with solar irrigation and green fields"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
              
              {/* Bottom media caption overlay with contrast scrim */}
              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/10 text-xs text-slate-200 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-white">Digital Transformation in Rural India</div>
                  <div className="text-[11px] text-emerald-400">Solar irrigation, crop advisory & welfare schemes</div>
                </div>
                <div className="text-right text-[11px] text-slate-400 font-mono tabular-nums">
                  Karnataka · Pan-India
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Full-Width Quick Categories Row */}
        <div id="popular-categories" className="mt-12 pt-8 border-t border-white/10">
          <div className="text-xs uppercase tracking-wider text-slate-400 font-medium mb-4">
            Popular Service Sectors
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {quickCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveTab(cat.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group flex flex-col p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-400/40 text-left transition-all"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-xs font-semibold text-white group-hover:text-emerald-300">
                    {cat.label}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {cat.count}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Trust & Independence Indicator Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400 pt-4 border-t border-white/5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Independent Citizen Information Portal · All Essential Services Free</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Direct Official Links</span>
            <span>·</span>
            <span>No Hidden Charges</span>
            <span>·</span>
            <span>No Aadhaar/OTP Required</span>
          </div>
        </div>

      </div>
    </section>
  );
};
