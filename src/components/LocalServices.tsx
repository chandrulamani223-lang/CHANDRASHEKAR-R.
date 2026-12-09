import React, { useState } from 'react';
import { LOCAL_SERVICES_DATA } from '../data/mockData';
import { Phone, MapPin, CheckCircle2, Search, Filter, ShieldCheck, Tag } from 'lucide-react';

export const LocalServices: React.FC = () => {
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const districts = ['All', 'Dharwad', 'Belagavi', 'Haveri', 'Bagalkot', 'Gadag'];
  const categories = [
    'All',
    'Tractor & Machinery',
    'Electrician & Borewell',
    'CSC & Citizen Portal',
    'Seeds & Agro',
    'Veterinary Care',
  ];

  const filteredServices = LOCAL_SERVICES_DATA.filter((srv) => {
    const matchesDistrict = selectedDistrict === 'All' || srv.district === selectedDistrict;
    const matchesCategory = selectedCategory === 'All' || srv.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      srv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.taluk.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDistrict && matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-sky-950 text-white rounded-3xl p-6 sm:p-8 shadow-sm mb-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider mb-2">
            <span>Sthaliya Seve · Village & Taluk Directory</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
            Local Rural Services Directory
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">
            Connect directly with verified local tractor operators, borewell electricians, Grama One citizen portals, veterinary assistance, and certified seed stores in your taluk.
          </p>
          <div className="text-xs text-emerald-300">
            All sponsored business listings are transparently labeled per ethical guidelines.
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mb-8 items-center">
        {/* District Filter */}
        <div className="md:col-span-4 flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">District:</span>
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="w-full py-1.5 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white"
          >
            {districts.map((d) => (
              <option key={d} value={d}>
                {d === 'All' ? 'All Districts' : d}
              </option>
            ))}
          </select>
        </div>

        {/* Category Filter */}
        <div className="md:col-span-4 flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">Service:</span>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full py-1.5 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'All Services' : c}
              </option>
            ))}
          </select>
        </div>

        {/* Search Input */}
        <div className="md:col-span-4 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or taluk..."
            className="w-full py-1.5 pl-8 pr-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((srv) => (
          <div
            key={srv.id}
            className={`bg-white dark:bg-slate-900 border rounded-3xl p-6 shadow-xs flex flex-col justify-between transition-colors ${
              srv.isSponsored
                ? 'border-sky-300 dark:border-sky-800/80 bg-sky-50/20 dark:bg-sky-950/20'
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  {srv.category}
                </span>

                {srv.isSponsored && (
                  <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300 bg-sky-100 dark:bg-sky-900/60 px-2 py-0.5 rounded">
                    <Tag className="w-2.5 h-2.5" />
                    Sponsored
                  </span>
                )}
              </div>

              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                {srv.name}
              </h3>

              <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mb-3">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>
                  {srv.taluk}, {srv.district} District
                </span>
              </div>

              <div className="text-xs text-slate-600 dark:text-slate-300 mb-4 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-100 dark:border-slate-700/60">
                <div className="text-slate-400 text-[11px]">Address:</div>
                <div className="font-medium mt-0.5">{srv.address}</div>
                <div className="text-slate-500 text-[11px] mt-1">Contact: {srv.contactPerson}</div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              {srv.verified && (
                <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified Business
                </span>
              )}

              <a
                href={`tel:${srv.phone.replace(/[^0-9+]/g, '')}`}
                className="inline-flex items-center gap-1.5 py-2 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {srv.phone}</span>
              </a>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
