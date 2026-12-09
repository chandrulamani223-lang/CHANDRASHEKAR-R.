import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SCHEMES_DATA } from '../data/mockData';
import { FileText, CheckCircle2, ExternalLink, ShieldAlert, Check, Calendar, Landmark, Info } from 'lucide-react';

export const SchemeGuide: React.FC = () => {
  const { language, searchQuery, isBookmarked, toggleBookmark } = useApp();

  const [selectedState, setSelectedState] = useState<'All' | 'Karnataka' | 'Central'>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSchemeDetail, setSelectedSchemeDetail] = useState<string | null>(null);

  const categories = [
    { id: 'All', label: 'All Schemes' },
    { id: 'farmer', label: 'Farmer & Agro' },
    { id: 'women', label: 'Women Empowerment' },
    { id: 'youth', label: 'Youth & Students' },
    { id: 'health', label: 'Health & Arogya' },
  ];

  const filteredSchemes = SCHEMES_DATA.filter((scheme) => {
    const titleMatch =
      !searchQuery ||
      scheme.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.titleKn.includes(searchQuery) ||
      scheme.benefit.toLowerCase().includes(searchQuery.toLowerCase());

    const stateMatch = selectedState === 'All' || scheme.state === selectedState;
    const catMatch = selectedCategory === 'All' || scheme.category === selectedCategory;

    return titleMatch && stateMatch && catMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white rounded-3xl p-6 sm:p-8 shadow-sm mb-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
            <span>Yojana Darshini · Public Welfare Guide</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
            Karnataka & Central Government Scheme Guide
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">
            Authentic, verified eligibility criteria, required documents checklists, and direct official portal links for public welfare programs without middlemen or false claims.
          </p>

          <div className="flex items-center gap-2 text-xs text-amber-300 bg-amber-500/10 border border-amber-400/20 px-3 py-2 rounded-xl">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>
              <strong>Independent Platform Notice:</strong> SMARTVILLAGE is a free informational initiative. We do not represent government agencies or ask for passwords/OTP.
            </span>
          </div>
        </div>
      </div>

      {/* Filter and State Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mb-8">
        {/* State Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Jurisdiction:</span>
          {(['All', 'Karnataka', 'Central'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setSelectedState(st)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                selectedState === st
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {st === 'All' ? 'All Jurisdictions' : st}
            </button>
          ))}
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Category:</span>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                selectedCategory === c.id
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchemes.map((scheme) => {
          const isExpanded = selectedSchemeDetail === scheme.id;
          const displayTitle = language === 'kn' ? scheme.titleKn : language === 'hi' ? scheme.titleHi : scheme.title;
          const displayBenefit = language === 'kn' ? scheme.benefitKn : language === 'hi' ? scheme.benefitHi : scheme.benefit;
          const displayEligibility = language === 'kn' ? scheme.eligibilityKn : language === 'hi' ? scheme.eligibilityHi : scheme.eligibility;

          return (
            <div
              key={scheme.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between hover:border-emerald-500/50 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    {scheme.state} Government
                  </span>
                  <button
                    onClick={() => toggleBookmark(scheme.id)}
                    className="text-xs text-slate-400 hover:text-emerald-600 font-medium"
                  >
                    {isBookmarked(scheme.id) ? 'Saved' : 'Save'}
                  </button>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                  {displayTitle}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {displayBenefit}
                </p>

                {/* Key Eligibility Highlights */}
                <div className="space-y-1.5 mb-4">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Key Eligibility:
                  </div>
                  {displayEligibility.slice(0, 2).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Expanded Details Section */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3 text-xs">
                    <div>
                      <strong className="block text-slate-900 dark:text-white mb-1">Documents Checklist:</strong>
                      <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-0.5">
                        {scheme.documentsRequired.map((doc, dIdx) => (
                          <li key={dIdx}>{doc}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <strong className="block text-slate-900 dark:text-white mb-1">Application Method:</strong>
                      <p className="text-slate-600 dark:text-slate-300">{scheme.applicationProcess}</p>
                    </div>

                    <div className="pt-2 text-[11px] text-slate-400 flex items-center justify-between">
                      <span>Source: {scheme.sourceAuthority}</span>
                      <span>Verified: {scheme.lastVerifiedDate}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Actions */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedSchemeDetail(isExpanded ? null : scheme.id)}
                  className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-600"
                >
                  {isExpanded ? 'Less Details' : 'View Checklist'}
                </button>

                <a
                  href={scheme.officialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-2 px-3 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors"
                >
                  <span>Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
