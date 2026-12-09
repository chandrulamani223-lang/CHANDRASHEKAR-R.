import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AIAssistant } from './components/AIAssistant';
import { FarmerCentre } from './components/FarmerCentre';
import { EducationCentre } from './components/EducationCentre';
import { EmploymentCentre } from './components/EmploymentCentre';
import { SchemeGuide } from './components/SchemeGuide';
import { BusinessToolkit } from './components/BusinessToolkit';
import { DailySmartTools } from './components/DailySmartTools';
import { CommunitySection } from './components/CommunitySection';
import { LocalServices } from './components/LocalServices';
import { FounderSection } from './components/FounderSection';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { SCHEMES_DATA, JOBS_DATA, CROP_GUIDES, LOCAL_SERVICES_DATA } from './data/mockData';
import {
  Sprout,
  GraduationCap,
  Briefcase,
  FileText,
  Calculator,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  Search,
} from 'lucide-react';

const MainContent: React.FC = () => {
  const { activeTab, setActiveTab, searchQuery, setSearchQuery, isBookmarked, toggleBookmark, language } = useApp();

  // If user has navigated to a specific module:
  if (activeTab === 'ai') return <AIAssistant />;
  if (activeTab === 'farmer') return <FarmerCentre />;
  if (activeTab === 'education') return <EducationCentre />;
  if (activeTab === 'jobs') return <EmploymentCentre />;
  if (activeTab === 'schemes') return <SchemeGuide />;
  if (activeTab === 'business') return <BusinessToolkit />;
  if (activeTab === 'calculators') return <DailySmartTools />;
  if (activeTab === 'community') return <CommunitySection />;
  if (activeTab === 'services') return <LocalServices />;
  if (activeTab === 'founder') return <FounderSection />;
  if (activeTab === 'admin') return <AdminDashboard />;

  // Otherwise, render full comprehensive Homepage
  return (
    <div>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Live Search Results Banner if active */}
      {searchQuery && (
        <section className="bg-emerald-50 dark:bg-emerald-950/40 border-b border-emerald-200 dark:border-emerald-800 py-6 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                Live Results for "{searchQuery}"
              </h2>
              <p className="text-xs text-emerald-700 dark:text-emerald-400">
                Found matching services across Government Schemes, Farmer Guides, and Careers.
              </p>
            </div>
            <button
              onClick={() => setSearchQuery('')}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors"
            >
              Reset Search
            </button>
          </div>
        </section>
      )}

      {/* 3. Core Service Modules Grid */}
      <section id="platform-services-grid" className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                <span>Inclusive Digital Infrastructure</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Empowering Rural Citizens Across India
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md">
              Explore purpose-built public utility services designed specifically for farmers, students, job seekers, and rural businesses.
            </p>
          </div>

          {/* Asymmetric Bento-style Grid of Modules */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Card 1: Farmer Centre */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between group hover:border-emerald-500/50 transition-all">
              <div>
                <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-5 border border-slate-100 dark:border-slate-800">
                  <img
                    src="/src/assets/images/farmer_smart_agriculture_1793879495683.jpg"
                    alt="Indian farmer with smart device in crop field"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1.5">
                  <Sprout className="w-4 h-4" />
                  <span>Krishi Kendra</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  Farmer Centre & Crop Calculators
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  Calculate crop production costs and net profit, convert land measurements (Guntas to Acres), determine scientific fertilizer doses, and check solar pump subsidies.
                </p>

                <div className="space-y-1 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Real-time Crop Cost & Profit Estimator</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>40 Guntas = 1 Acre Land Unit Converter</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => {
                    setActiveTab('farmer');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <span>Open Farmer Centre</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Card 2: Government Scheme Guide */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between group hover:border-emerald-500/50 transition-all">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mb-5">
                  <FileText className="w-6 h-6" />
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Yojana Darshini</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  Karnataka & Central Scheme Guide
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  Verified eligibility, required documents checklists, and direct official application links for Gruha Lakshmi, PM-KISAN, Yuva Nidhi, Raitha Siri, and Ayushman Bharat.
                </p>

                <div className="space-y-1 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Karnataka Guarantee Schemes & Seva Sindhu</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Independent Information · Zero Middleman Fees</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => {
                    setActiveTab('schemes');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-emerald-600 dark:hover:bg-emerald-600 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <span>Explore All Schemes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Card 3: Education & Scholarships */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between group hover:border-sky-500/50 transition-all">
              <div>
                <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-5 border border-slate-100 dark:border-slate-800">
                  <img
                    src="/src/assets/images/education_rural_empowerment_1793879496510.jpg"
                    alt="Indian students in digital library"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-sky-600 dark:text-sky-400 mb-1.5">
                  <GraduationCap className="w-4 h-4" />
                  <span>Vidya Kendra</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  Education, Scholarships & Coding
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  Karnataka SSP Post-Matric scholarships, free web development and Python courses, VTU engineering materials, and career roadmaps by qualification.
                </p>

                <div className="space-y-1 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-500" />
                    <span>Free Full-Stack Coding & Digital Literacy</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-500" />
                    <span>10th, PUC & Degree Career Roadmaps</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => {
                    setActiveTab('education');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <span>Access Education Centre</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Card 4: Employment & Resume Builder */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between group hover:border-emerald-500/50 transition-all">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-400 flex items-center justify-center mb-5">
                  <Briefcase className="w-6 h-6" />
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1.5">
                  <Briefcase className="w-4 h-4" />
                  <span>Udyoga Kendra</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  Jobs & Free Professional Resume Builder
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  Recruitment alerts for Karnataka civil, banking, postal and railway jobs, interview preparation guidance, and an instant printable resume maker.
                </p>

                <div className="space-y-1 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>One-Click Printable / PDF Resume Maker</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Verified Government Recruitment Portals</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => {
                    setActiveTab('jobs');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-emerald-600 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <span>Build Resume & Find Jobs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Card 5: Business Toolkit */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between group hover:border-sky-500/50 transition-all">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center mb-5">
                  <Calculator className="w-6 h-6" />
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-teal-600 dark:text-teal-400 mb-1.5">
                  <Calculator className="w-4 h-4" />
                  <span>Vyapara Mitra</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  Business Toolkit & GST Invoicing
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  Create clean printable GST bills, calculate profit margins and markups, track monthly business expenses, and review MSME Udyam registration guidelines.
                </p>

                <div className="space-y-1 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-500" />
                    <span>Free GST Invoice Generator with Print Support</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-500" />
                    <span>Small Business & Mudra Loan Guidance</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => {
                    setActiveTab('business');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-sky-600 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <span>Open Business Tools</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Card 6: AI Multilingual Assistant */}
            <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-sky-950 text-white border border-emerald-500/30 rounded-3xl p-6 shadow-sm flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-sky-500 text-white flex items-center justify-center mb-5 shadow-sm">
                  <Sparkles className="w-6 h-6 text-amber-200" />
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 mb-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>Gemini 3.8 Flash AI</span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2">
                  SMARTVILLAGE AI Digital Assistant
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  Ask questions in Kannada (ಕನ್ನಡ), English, or Hindi. Get instant, simple explanations on welfare schemes, crop pests, bank procedures, and college admissions.
                </p>

                <div className="space-y-1 text-xs text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Supports Voice Dictation on Mobile & Desktop</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Instant Answers in Everyday Language</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10">
                <button
                  onClick={() => {
                    setActiveTab('ai');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 hover:from-emerald-400 hover:to-sky-400 text-white text-xs font-semibold shadow-md transition-transform active:scale-95"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Start AI Conversation</span>
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. Featured Government Schemes Preview */}
      <section className="py-16 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                Verified Civic Directory
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Featured Government Welfare Schemes
              </h2>
            </div>
            <button
              onClick={() => {
                setActiveTab('schemes');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 self-start"
            >
              <span>View All Schemes & Checklists</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCHEMES_DATA.slice(0, 3).map((scheme) => (
              <div
                key={scheme.id}
                className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {scheme.state} Government
                    </span>
                    <span>Verified: {scheme.lastVerifiedDate}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                    {language === 'kn' ? scheme.titleKn : scheme.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {language === 'kn' ? scheme.benefitKn : scheme.benefit}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
                  <button
                    onClick={() => {
                      setActiveTab('schemes');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    View Documents List →
                  </button>
                  <a
                    href={scheme.officialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  >
                    Portal
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Community & Discussions Preview */}
      <section className="py-16 bg-slate-50 dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                Grama Samvada
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Active Community Discussions
              </h2>
            </div>
            <button
              onClick={() => {
                setActiveTab('community');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 self-start"
            >
              <span>Join Discussion Forum</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
                Agriculture
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-2 mb-2">
                What is the optimum spacing and fertilizer dose for Ragi in red soil?
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mb-4">
                Answered by Dr. S. Patil (Agri Extension Officer): GPU-28 and KMR-301 need 22.5 to 30 cm line spacing...
              </p>
              <button
                onClick={() => setActiveTab('community')}
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                Read 2 Verified Answers →
              </button>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] font-semibold text-sky-600 bg-sky-50 dark:bg-sky-950/60 px-2 py-0.5 rounded">
                Government Schemes
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-2 mb-2">
                How to verify Aadhaar seeding (NPCI mandate) for Gruha Lakshmi?
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mb-4">
                Answered by Ramesh Grama Mitra: Visit your branch or check through the UIDAI resident bank seeding portal...
              </p>
              <button
                onClick={() => setActiveTab('community')}
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                Read 3 Verified Answers →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Founder Section */}
      <FounderSection />

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
        <Navbar />
        <main className="flex-1">
          <MainContent />
        </main>
        <Footer />
        <AuthModal />
      </div>
    </AppProvider>
  );
}
