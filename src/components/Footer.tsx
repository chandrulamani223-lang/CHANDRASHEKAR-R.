import React from 'react';
import { useApp } from '../context/AppContext';
import { Heart, ShieldCheck, Mail, Globe, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveTab } = useApp();

  const handleNav = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 text-xs py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand & Founder Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-600 to-sky-500 text-white font-bold text-base flex items-center justify-center">
                S
              </div>
              <span className="text-lg font-black tracking-tight text-white">
                SMART<span className="text-emerald-400">VILLAGE</span>
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Connecting People, Empowering Villages, Building a Smarter Future. An independent Indian public-service platform founded by <strong>Chandru Lamani</strong> to make digital empowerment accessible to every citizen.
            </p>

            <div className="pt-2 text-[11px] text-slate-400 space-y-1">
              <div>Founder & Creator: <strong>Chandru Lamani</strong></div>
              <div>Direct Contact: <a href="mailto:chandrulamani792@gmail.com" className="text-emerald-400 hover:underline">chandrulamani792@gmail.com</a></div>
            </div>
          </div>

          {/* Column 1: Citizen Tools */}
          <div className="space-y-3">
            <div className="font-bold uppercase tracking-wider text-white text-xs">
              Farmer & Rural Tools
            </div>
            <ul className="space-y-2">
              <li>
                <button onClick={() => handleNav('farmer')} className="hover:text-emerald-400 transition-colors">
                  Crop Cost & Profit Calculator
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('farmer')} className="hover:text-emerald-400 transition-colors">
                  Guntas to Acres Converter
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('farmer')} className="hover:text-emerald-400 transition-colors">
                  Fertilizer Dose Calculator
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('farmer')} className="hover:text-emerald-400 transition-colors">
                  Micro-Irrigation & Solar Pumps
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('services')} className="hover:text-emerald-400 transition-colors">
                  Tractor & Agro Repair Directory
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Government & Education */}
          <div className="space-y-3">
            <div className="font-bold uppercase tracking-wider text-white text-xs">
              Schemes & Careers
            </div>
            <ul className="space-y-2">
              <li>
                <button onClick={() => handleNav('schemes')} className="hover:text-emerald-400 transition-colors">
                  Karnataka Gruha Lakshmi
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('schemes')} className="hover:text-emerald-400 transition-colors">
                  PM-KISAN Samman Nidhi
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('education')} className="hover:text-emerald-400 transition-colors">
                  SSP Post-Matric Scholarships
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('jobs')} className="hover:text-emerald-400 transition-colors">
                  Free Professional Resume Builder
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('education')} className="hover:text-emerald-400 transition-colors">
                  Free Programming & Coding Courses
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Trust & Safety */}
          <div className="space-y-3">
            <div className="font-bold uppercase tracking-wider text-white text-xs">
              Trust & Transparency
            </div>
            <ul className="space-y-2">
              <li>
                <button onClick={() => handleNav('founder')} className="hover:text-emerald-400 transition-colors">
                  About Founder Chandru Lamani
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('community')} className="hover:text-emerald-400 transition-colors">
                  Community Q&A Board
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('business')} className="hover:text-emerald-400 transition-colors">
                  Free GST Invoice Generator
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('calculators')} className="hover:text-emerald-400 transition-colors">
                  Bank Loan EMI Calculator
                </button>
              </li>
              <li>
                <a
                  href="https://sevasindhu.karnataka.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1"
                >
                  <span>Karnataka Seva Sindhu</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Public Disclaimer & Legal Notice */}
        <div className="pt-8 space-y-4">
          <div className="flex items-start gap-2 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <strong>Public Service Independence Disclaimer:</strong> SMARTVILLAGE is an independent civic information platform created by Chandru Lamani to promote digital literacy in rural communities. SMARTVILLAGE is not an official government portal, does not collect government service fees, and never requests Aadhaar numbers, OTPs, or bank passwords. All official scheme applications and recruitment enrollments are redirected to verified public portals (e.g. Seva Sindhu, India Post, PM-KISAN, SSP Karnataka).
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 pt-2">
            <div>
              © 2026 SMARTVILLAGE. Conceived & Founded by Chandru Lamani. All public resources free for everyone.
            </div>
            <div className="flex items-center gap-4">
              <span>Privacy Policy</span>
              <span>·</span>
              <span>Terms of Public Use</span>
              <span>·</span>
              <span>Ethical Ad Policy</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
