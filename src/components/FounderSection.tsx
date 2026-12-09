import React from 'react';
import { useApp } from '../context/AppContext';
import { HeartHandshake, Lightbulb, Compass, Award, Mail, Globe, ShieldCheck } from 'lucide-react';

export const FounderSection: React.FC = () => {
  const { setActiveTab } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      
      {/* Main Founder Showcase Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-12 shadow-sm overflow-hidden relative">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Portrait Column */}
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            <div className="relative w-64 sm:w-72 aspect-[3/4] rounded-3xl overflow-hidden border-4 border-emerald-500/20 shadow-2xl mb-4 group">
              <img
                src="/assets/aistudio/1717562969223_072f78db.jpg"
                alt="Founder & Creator Chandru Lamani"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 text-white text-xs font-semibold">
                Chandru Lamani · Founder
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              Chandru Lamani
            </h2>
            <div className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mt-1">
              Founder & Creator, SMARTVILLAGE
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Tech Entrepreneur · Rural Digital Evangelist
            </div>

            <div className="mt-4 flex items-center gap-3">
              <a
                href="mailto:chandrulamani792@gmail.com"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950 text-slate-700 dark:text-slate-300 text-xs font-medium transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-600" />
                <span>chandrulamani792@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Vision & Mission Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              <span>Founder's Message & Core Philosophy</span>
            </div>

            <blockquote className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white leading-snug tracking-tight">
              "Technology should not remain an urban privilege. When we empower our villages with clean digital tools, accurate knowledge, and direct government access, we empower India."
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-800/40">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
                  <Lightbulb className="w-4 h-4 text-emerald-600" />
                  <span>The Vision</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  Building technology that makes everyday life easier, clearer, and more prosperous for every citizen.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/60 dark:border-sky-800/40">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300 mb-1">
                  <Compass className="w-4 h-4 text-sky-600" />
                  <span>The Mission</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  Connecting rural and urban communities through accessible, bilingual digital services and transparent civic knowledge.
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                <strong>Dear Citizens & Friends,</strong> I started SMARTVILLAGE because I saw firsthand the challenges faced by farmers trying to understand complex crop calculations, young students searching for genuine scholarships, and elderly parents struggling to access welfare guarantee benefits without paying unauthorized middlemen.
              </p>
              <p>
                SMARTVILLAGE is designed from the ground up to be 100% free, honest, and accessible in Kannada, English, and Hindi. Whether you are calculating fertilizer dosage for two acres of Ragi in Haveri, building your first job resume in Dharwad, or checking Gruha Lakshmi application steps, SMARTVILLAGE is your reliable partner.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
              <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                Zero Subscription or Hidden Fees
              </span>
              <span>·</span>
              <span>Committed to Rural Digital Literacy</span>
              <span>·</span>
              <button
                onClick={() => setActiveTab('ai')}
                className="text-sky-600 dark:text-sky-400 hover:underline font-semibold"
              >
                Ask our AI assistant →
              </button>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};
