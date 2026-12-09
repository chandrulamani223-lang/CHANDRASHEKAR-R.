import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CROP_GUIDES } from '../data/mockData';
import { Sprout, Calculator, Droplets, PhoneCall, ExternalLink, HelpCircle, ArrowRightLeft } from 'lucide-react';

export const FarmerCentre: React.FC = () => {
  const { language, isBookmarked, toggleBookmark } = useApp();

  // Active sub-tab inside Farmer Centre
  const [activeSubTab, setActiveSubTab] = useState<'calculators' | 'crops' | 'irrigation' | 'resources'>('calculators');

  // 1. Crop Cost & Profit Calculator State
  const [cropType, setCropType] = useState('Paddy');
  const [landAcres, setLandAcres] = useState<number>(2);
  const [seedCost, setSeedCost] = useState<number>(2500);
  const [fertilizerCost, setFertilizerCost] = useState<number>(4500);
  const [laborCost, setLaborCost] = useState<number>(8000);
  const [machineryCost, setMachineryCost] = useState<number>(3500);
  const [otherCost, setOtherCost] = useState<number>(1500);
  const [expectedYieldQuintals, setExpectedYieldQuintals] = useState<number>(45);
  const [marketRatePerQuintal, setMarketRatePerQuintal] = useState<number>(2300);

  // Calculations
  const totalCost = (seedCost + fertilizerCost + laborCost + machineryCost + otherCost) * landAcres;
  const totalRevenue = expectedYieldQuintals * marketRatePerQuintal;
  const netProfit = totalRevenue - totalCost;
  const profitMarginPercent = totalCost > 0 ? ((netProfit / totalCost) * 100).toFixed(1) : '0';

  // 2. Land Area Unit Converter State
  const [inputAreaValue, setInputAreaValue] = useState<number>(1);
  const [fromUnit, setFromUnit] = useState<'acres' | 'guntas' | 'bighas' | 'cents' | 'sqft' | 'hectares'>('acres');

  // Base unit: Square Feet
  // 1 Acre = 43,560 sq ft
  // 1 Gunta (Karnataka) = 1,089 sq ft (40 guntas = 1 acre)
  // 1 Bigha (Standard) = 27,225 sq ft
  // 1 Cent (South India) = 435.6 sq ft (100 cents = 1 acre)
  // 1 Hectare = 107,639 sq ft (2.471 acres)
  const toSqFtMultiplier: Record<string, number> = {
    acres: 43560,
    guntas: 1089,
    bighas: 27225,
    cents: 435.6,
    sqft: 1,
    hectares: 107639,
  };

  const sqFtValue = inputAreaValue * (toSqFtMultiplier[fromUnit] || 1);

  const convertedValues = {
    acres: (sqFtValue / 43560).toFixed(3),
    guntas: (sqFtValue / 1089).toFixed(2),
    bighas: (sqFtValue / 27225).toFixed(2),
    cents: (sqFtValue / 435.6).toFixed(1),
    sqft: Math.round(sqFtValue).toLocaleString('en-IN'),
    hectares: (sqFtValue / 107639).toFixed(3),
  };

  // 3. Fertilizer Dose Calculator
  const [fertCrop, setFertCrop] = useState<'Paddy' | 'Ragi' | 'Maize' | 'Sugarcane' | 'Cotton'>('Ragi');
  const [fertAcres, setFertAcres] = useState<number>(1);

  // Fertilizer recommendations per acre in kg (Urea, DAP, MOP)
  const fertilizerRules: Record<string, { urea: number; dap: number; mop: number; notes: string }> = {
    Ragi: { urea: 45, dap: 35, mop: 18, notes: 'Apply 50% Urea + full DAP & MOP at sowing. Remaining Urea after 30 days.' },
    Paddy: { urea: 85, dap: 55, mop: 35, notes: 'Apply in 3 split doses: Basal, Tillering, and Panicle initiation.' },
    Maize: { urea: 95, dap: 60, mop: 40, notes: 'Apply zinc sulphate 10kg/acre along with basal dose for higher cob yield.' },
    Sugarcane: { urea: 180, dap: 100, mop: 90, notes: 'Split across 4 doses with adequate irrigation.' },
    Cotton: { urea: 70, dap: 45, mop: 30, notes: 'Monitor with boron foliar spray during flowering stage.' },
  };

  const curFert = fertilizerRules[fertCrop];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Header with Visual Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-8 bg-gradient-to-r from-emerald-900 to-teal-950 text-white rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="lg:col-span-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300 uppercase tracking-wider mb-2">
            <span>Krishi Kendra · Verified Agricultural Platform</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
            Farmer Knowledge & Smart Tools Centre
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl mb-4">
            Calculate your cultivation costs and profit margins, convert traditional land measurements (Guntas, Acres, Cents), get scientific fertilizer recommendations, and access verified government agricultural portals.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-emerald-200">
            <span className="flex items-center gap-1.5">
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
              Kisan Toll-Free Helpline: <strong>1800-180-1551</strong>
            </span>
            <span className="hidden sm:inline">·</span>
            <span>Karnataka Raitha Sahayavani: <strong>155251</strong></span>
          </div>
        </div>
        <div className="lg:col-span-4 hidden lg:block">
          <div className="rounded-2xl overflow-hidden border border-white/20 shadow-lg aspect-[4/3]">
            <img
              src="/src/assets/images/farmer_smart_agriculture_1793879495683.jpg"
              alt="Indian farmer checking crops with smart device"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Segmented Control Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-4 mb-8 overflow-x-auto">
        <button
          onClick={() => setActiveSubTab('calculators')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            activeSubTab === 'calculators'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Agri Calculators & Converters
        </button>
        <button
          onClick={() => setActiveSubTab('crops')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            activeSubTab === 'crops'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Seasonal Crop Guides
        </button>
        <button
          onClick={() => setActiveSubTab('irrigation')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            activeSubTab === 'irrigation'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Smart Irrigation & Solar
        </button>
        <button
          onClick={() => setActiveSubTab('resources')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            activeSubTab === 'resources'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Portals & Market (APMC)
        </button>
      </div>

      {/* Sub-tab 1: Calculators & Converters */}
      {activeSubTab === 'calculators' && (
        <div className="space-y-10">
          
          {/* A. Crop Cost & Profit Calculator */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  Crop Cost & Net Profit Calculator
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Plan your investment, predict yield value, and determine your return on farming expenditure.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Inputs */}
              <div className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Crop Name
                    </label>
                    <select
                      value={cropType}
                      onChange={(e) => setCropType(e.target.value)}
                      className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option value="Paddy">Paddy / Rice (ಭತ್ತ)</option>
                      <option value="Ragi">Finger Millet / Ragi (ರಾಗಿ)</option>
                      <option value="Maize">Maize / Corn (ಮೆಕ್ಕೆಜೋಳ)</option>
                      <option value="Groundnut">Groundnut (ಕಡಲೆಕಾಯಿ)</option>
                      <option value="Cotton">Bt Cotton (ಹತ್ತಿ)</option>
                      <option value="Sugarcane">Sugarcane (ಕಬ್ಬು)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Cultivation Area (Acres)
                    </label>
                    <input
                      type="number"
                      min="0.5"
                      step="0.5"
                      value={landAcres}
                      onChange={(e) => setLandAcres(Math.max(0.1, parseFloat(e.target.value) || 0))}
                      className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 pt-2">
                  Expenses Per Acre (₹)
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] text-slate-600 dark:text-slate-400 mb-1">Seeds & Nursery</label>
                    <input
                      type="number"
                      value={seedCost}
                      onChange={(e) => setSeedCost(parseFloat(e.target.value) || 0)}
                      className="w-full py-2 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-600 dark:text-slate-400 mb-1">Fertilizer & Pesticide</label>
                    <input
                      type="number"
                      value={fertilizerCost}
                      onChange={(e) => setFertilizerCost(parseFloat(e.target.value) || 0)}
                      className="w-full py-2 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-600 dark:text-slate-400 mb-1">Field Labor & Weeding</label>
                    <input
                      type="number"
                      value={laborCost}
                      onChange={(e) => setLaborCost(parseFloat(e.target.value) || 0)}
                      className="w-full py-2 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-600 dark:text-slate-400 mb-1">Tractor & Harvester</label>
                    <input
                      type="number"
                      value={machineryCost}
                      onChange={(e) => setMachineryCost(parseFloat(e.target.value) || 0)}
                      className="w-full py-2 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-600 dark:text-slate-400 mb-1">Irrigation / Transport</label>
                    <input
                      type="number"
                      value={otherCost}
                      onChange={(e) => setOtherCost(parseFloat(e.target.value) || 0)}
                      className="w-full py-2 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white tabular-nums"
                    />
                  </div>
                </div>

                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 pt-2">
                  Expected Output & Market Price
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Total Expected Yield (Quintals)
                    </label>
                    <input
                      type="number"
                      value={expectedYieldQuintals}
                      onChange={(e) => setExpectedYieldQuintals(parseFloat(e.target.value) || 0)}
                      className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Expected Market Rate / MSP (₹ per Quintal)
                    </label>
                    <input
                      type="number"
                      value={marketRatePerQuintal}
                      onChange={(e) => setMarketRatePerQuintal(parseFloat(e.target.value) || 0)}
                      className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white tabular-nums"
                    />
                  </div>
                </div>
              </div>

              {/* Results Summary Box */}
              <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
                <div>
                  <h3 className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-4">
                    Financial Summary ({landAcres} Acres of {cropType})
                  </h3>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-600 dark:text-slate-400">Total Cultivation Cost:</span>
                      <span className="font-semibold text-slate-900 dark:text-white tabular-nums">
                        ₹{totalCost.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-600 dark:text-slate-400">Total Expected Revenue:</span>
                      <span className="font-semibold text-slate-900 dark:text-white tabular-nums">
                        ₹{totalRevenue.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="pt-3 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex justify-between items-center text-base sm:text-lg font-bold">
                        <span className={netProfit >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600'}>
                          {netProfit >= 0 ? 'Estimated Net Profit:' : 'Estimated Loss:'}
                        </span>
                        <span
                          className={`tabular-nums ${
                            netProfit >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600'
                          }`}
                        >
                          ₹{Math.abs(netProfit).toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 mt-1">
                        <span>Return on Investment (ROI):</span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                          {profitMarginPercent}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 text-xs text-emerald-900 dark:text-emerald-300">
                  Tip: Ensure your crop survey (Crop Survey App) is registered by the taluk surveyor to claim MSP support in Karnataka APMCs.
                </div>
              </div>
            </div>
          </div>

          {/* B. Land Area Measurement Converter */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-2xl bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-400">
                <ArrowRightLeft className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  Indian Rural Land Area Unit Converter
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Instant conversion between Guntas, Acres, Bighas, Cents, Square Feet, and Hectares.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 space-y-3">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Enter Land Value
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    value={inputAreaValue}
                    onChange={(e) => setInputAreaValue(parseFloat(e.target.value) || 0)}
                    className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white tabular-nums"
                  />
                  <select
                    value={fromUnit}
                    onChange={(e) => setFromUnit(e.target.value as any)}
                    className="py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-medium text-slate-900 dark:text-white"
                  >
                    <option value="acres">Acres (ಎಕರೆ)</option>
                    <option value="guntas">Guntas (ಗುಂಟೆ)</option>
                    <option value="cents">Cents (ಸೆಂಟ್ಸ್)</option>
                    <option value="bighas">Bighas (ವಿಘಾ)</option>
                    <option value="hectares">Hectares (ಹೆಕ್ಟೇರ್)</option>
                    <option value="sqft">Square Feet (ಚದರ ಅಡಿ)</option>
                  </select>
                </div>
                <div className="text-[11px] text-slate-400">
                  Standard rule: 1 Acre = 40 Guntas = 100 Cents = 43,560 Sq Ft.
                </div>
              </div>

              {/* Converted Values Grid */}
              <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-center">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Guntas (ಗುಂಟೆ)</div>
                  <div className="text-base font-bold text-slate-900 dark:text-white tabular-nums mt-1">
                    {convertedValues.guntas}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-center">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Acres (ಎಕರೆ)</div>
                  <div className="text-base font-bold text-emerald-600 dark:text-emerald-400 tabular-nums mt-1">
                    {convertedValues.acres}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-center">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Cents (ಸೆಂಟ್ಸ್)</div>
                  <div className="text-base font-bold text-slate-900 dark:text-white tabular-nums mt-1">
                    {convertedValues.cents}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-center">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Hectares</div>
                  <div className="text-base font-bold text-slate-900 dark:text-white tabular-nums mt-1">
                    {convertedValues.hectares}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-center">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Bighas</div>
                  <div className="text-base font-bold text-slate-900 dark:text-white tabular-nums mt-1">
                    {convertedValues.bighas}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-center">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Square Feet</div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white tabular-nums mt-1 truncate">
                    {convertedValues.sqft}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* C. Fertilizer Calculation Guidance */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-2xl bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400">
                <Sprout className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  Scientific Fertilizer Dose Calculator
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Recommended standard N-P-K nutrient application per acre to prevent soil degradation and overuse.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Select Target Crop
                  </label>
                  <select
                    value={fertCrop}
                    onChange={(e) => setFertCrop(e.target.value as any)}
                    className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white"
                  >
                    <option value="Ragi">Finger Millet / Ragi (ರಾಗಿ)</option>
                    <option value="Paddy">Paddy / Rice (ಭತ್ತ)</option>
                    <option value="Maize">Maize / Corn (ಮೆಕ್ಕೆಜೋಳ)</option>
                    <option value="Sugarcane">Sugarcane (ಕಬ್ಬು)</option>
                    <option value="Cotton">Cotton (ಹತ್ತಿ)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Area (Acres)
                  </label>
                  <input
                    type="number"
                    min="0.5"
                    step="0.5"
                    value={fertAcres}
                    onChange={(e) => setFertAcres(Math.max(0.2, parseFloat(e.target.value) || 0))}
                    className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white tabular-nums"
                  />
                </div>
              </div>

              {/* Requirement Cards */}
              <div className="md:col-span-7 space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 text-center">
                    <div className="text-xs text-amber-800 dark:text-amber-300 font-semibold">Urea (Nitrogen)</div>
                    <div className="text-xl font-bold text-amber-950 dark:text-white tabular-nums mt-1">
                      {Math.round(curFert.urea * fertAcres)} kg
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 text-center">
                    <div className="text-xs text-emerald-800 dark:text-emerald-300 font-semibold">DAP (Phosphorus)</div>
                    <div className="text-xl font-bold text-emerald-950 dark:text-white tabular-nums mt-1">
                      {Math.round(curFert.dap * fertAcres)} kg
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800/40 text-center">
                    <div className="text-xs text-sky-800 dark:text-sky-300 font-semibold">MOP (Potash)</div>
                    <div className="text-xl font-bold text-sky-950 dark:text-white tabular-nums mt-1">
                      {Math.round(curFert.mop * fertAcres)} kg
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  <strong>Dosage Schedule:</strong> {curFert.notes}
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Sub-tab 2: Seasonal Crop Guides */}
      {activeSubTab === 'crops' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CROP_GUIDES.map((crop) => (
            <div
              key={crop.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {crop.name} ({crop.nameKn})
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-1">
                      <span>Season: {crop.season}</span>
                      <span>·</span>
                      <span>Duration: {crop.durationDays}</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                    {crop.averageYieldPerAcre}
                  </span>
                </div>

                <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 pt-3">
                  <div>
                    <strong className="text-slate-900 dark:text-white">Suitable Soil:</strong> {crop.suitableSoil}
                  </div>
                  <div>
                    <strong className="text-slate-900 dark:text-white">Water Need:</strong> {crop.waterRequirement}
                  </div>
                  <div>
                    <strong className="text-slate-900 dark:text-white">Recommended NPK:</strong> {crop.recommendedFertilizer}
                  </div>
                  <div>
                    <strong className="text-slate-900 dark:text-white">Pest Management:</strong> {crop.keyPestManagement}
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
                <span className="text-slate-400">Verified by UAS Dharwad & UAS Bengaluru</span>
                <button
                  onClick={() => toggleBookmark(crop.id)}
                  className="text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
                >
                  {isBookmarked(crop.id) ? 'Saved' : 'Save Guide'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Sub-tab 3: Smart Irrigation & Solar Pumps */}
      {activeSubTab === 'irrigation' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Micro-Irrigation & Solar Water Pumping Schemes
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Modern irrigation technologies reduce electricity dependence, conserve 40-60% groundwater, and improve crop yield by delivering water and liquid fertilizer directly to plant roots.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-emerald-50/60 dark:bg-slate-800 border border-emerald-200/60 dark:border-slate-700">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-3">
                <Droplets className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                Drip Irrigation Subsidy
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                Under Pradhan Mantri Krishi Sinchayee Yojana (PMKSY), small & marginal farmers in Karnataka receive up to 90% subsidy for installing drip irrigation kits.
              </p>
              <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                Contact: Taluk Horticulture / Agriculture Office
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-sky-50/60 dark:bg-slate-800 border border-sky-200/60 dark:border-slate-700">
              <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center mb-3">
                <Sprout className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                PM-KUSUM Solar Pumps
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                Subsidized standalone solar-powered agriculture pumps (3HP, 5HP, 7.5HP) for off-grid farmlands, eliminating generator diesel costs and frequent power outages.
              </p>
              <div className="text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                Official Portal: kusum.mnre.gov.in
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="w-9 h-9 rounded-xl bg-slate-700 text-white flex items-center justify-center mb-3">
                <Droplets className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                Krishi Bhagya Farm Ponds
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                Karnataka government scheme providing 80-90% financial aid for digging farm ponds (Krishi Honda) with polythene lining to store rainwater for emergency crop watering.
              </p>
              <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                Apply through: FRUITS Karnataka Portal
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sub-tab 4: Portals & APMC Directory */}
      {activeSubTab === 'resources' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            Official Agricultural Portals & Helplines
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href="https://fruits.karnataka.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 transition-colors flex items-center justify-between group"
            >
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600">
                  FRUITS Karnataka (Farmer Registration)
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Single portal for all Karnataka farmer subsidies, crop insurance & FID creation.
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 shrink-0" />
            </a>

            <a
              href="https://enam.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 transition-colors flex items-center justify-between group"
            >
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600">
                  e-NAM (National Agriculture Market)
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Pan-India electronic trading portal uniting APMC mandis for fair crop prices.
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 shrink-0" />
            </a>

            <a
              href="https://pmkisan.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 transition-colors flex items-center justify-between group"
            >
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600">
                  PM-KISAN Samman Nidhi Portal
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Check installment status, e-KYC compliance, and village dashboard data.
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 shrink-0" />
            </a>

            <a
              href="https://raitamitra.karnataka.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 transition-colors flex items-center justify-between group"
            >
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600">
                  Karnataka Raita Mitra Portal
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Department of Agriculture announcements, seed distribution & tractor subsidy details.
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 shrink-0" />
            </a>
          </div>
        </div>
      )}

    </div>
  );
};
