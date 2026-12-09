import React, { useState } from 'react';
import { Calculator, Calendar, Percent, PiggyBank, Scale, Clock } from 'lucide-react';

export const DailySmartTools: React.FC = () => {
  const [activeTool, setActiveTool] = useState<'emi' | 'percentage' | 'age' | 'savings' | 'units' | 'dates'>('emi');

  // 1. EMI Calculator State
  const [emiPrincipal, setEmiPrincipal] = useState<number>(300000);
  const [emiRate, setEmiRate] = useState<number>(9.5);
  const [emiTenureYears, setEmiTenureYears] = useState<number>(3);

  const monthlyRate = emiRate / 12 / 100;
  const totalMonths = emiTenureYears * 12;
  const emiValue =
    monthlyRate > 0 && totalMonths > 0
      ? (emiPrincipal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1)
      : emiPrincipal / (totalMonths || 1);

  const totalPayment = emiValue * totalMonths;
  const totalInterest = totalPayment - emiPrincipal;

  // 2. Percentage Calculator State
  const [pctX, setPctX] = useState<number>(18);
  const [pctY, setPctY] = useState<number>(2500);
  const pctResult = ((pctX * pctY) / 100).toFixed(2);

  // 3. Age Calculator State
  const [dob, setDob] = useState<string>('1998-05-15');
  const calculateAge = (dateStr: string) => {
    if (!dateStr) return { years: 0, months: 0, days: 0 };
    const birth = new Date(dateStr);
    const now = new Date();
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    return { years, months, days };
  };
  const age = calculateAge(dob);

  // 4. Savings / Recurring Deposit Calculator
  const [monthlyDeposit, setMonthlyDeposit] = useState<number>(2000);
  const [savingsRate, setSavingsRate] = useState<number>(7.1);
  const [savingsYears, setSavingsYears] = useState<number>(5);

  const totalDeposited = monthlyDeposit * savingsYears * 12;
  // Compound monthly approximation
  const n = savingsYears * 12;
  const r = savingsRate / 100 / 12;
  const maturityAmount = monthlyDeposit * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  const savingsInterest = maturityAmount - totalDeposited;

  // 5. Unit Converter State
  const [weightKg, setWeightKg] = useState<number>(100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-sm mb-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
            <span>Sarala Ganaka · Everyday Life Calculators</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
            Daily Smart Calculators & Converters
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Fast, zero-cost, accurate daily calculations for bank loan EMI, exact age, business discount percentages, savings growth, and agricultural weight units.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-4 mb-8 overflow-x-auto">
        <button
          onClick={() => setActiveTool('emi')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            activeTool === 'emi' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Loan EMI Calculator
        </button>
        <button
          onClick={() => setActiveTool('percentage')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            activeTool === 'percentage' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Percentage & Discount
        </button>
        <button
          onClick={() => setActiveTool('age')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            activeTool === 'age' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Exact Age Calculator
        </button>
        <button
          onClick={() => setActiveTool('savings')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            activeTool === 'savings' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Savings & RD Calculator
        </button>
        <button
          onClick={() => setActiveTool('units')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            activeTool === 'units' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Weight & Crop Units
        </button>
      </div>

      {/* 1. Loan EMI Calculator */}
      {activeTool === 'emi' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="md:col-span-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Bank Loan & Tractor EMI Calculator
            </h2>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Loan Amount (₹)
              </label>
              <input
                type="number"
                step="5000"
                value={emiPrincipal}
                onChange={(e) => setEmiPrincipal(parseFloat(e.target.value) || 0)}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white tabular-nums"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Annual Interest Rate (% p.a.)
              </label>
              <input
                type="number"
                step="0.1"
                value={emiRate}
                onChange={(e) => setEmiRate(parseFloat(e.target.value) || 0)}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white tabular-nums"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Loan Tenure (Years)
              </label>
              <input
                type="number"
                min="1"
                max="30"
                value={emiTenureYears}
                onChange={(e) => setEmiTenureYears(parseFloat(e.target.value) || 1)}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white tabular-nums"
              />
            </div>
          </div>

          <div className="md:col-span-6 bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
            <div>
              <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">
                Monthly Repayment
              </div>
              <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
                ₹{Math.round(emiValue).toLocaleString('en-IN')}{' '}
                <span className="text-xs font-normal text-slate-500">/ month</span>
              </div>

              <div className="space-y-3 mt-6 pt-6 border-t border-slate-200 dark:border-slate-700 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Principal Borrowed:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                    ₹{emiPrincipal.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Interest to Bank:</span>
                  <span className="font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
                    ₹{Math.round(totalInterest).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-sm text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-700">
                  <span>Total Amount Payable:</span>
                  <span className="tabular-nums">₹{Math.round(totalPayment).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div className="text-[11px] text-slate-400 mt-4">
              Calculated on standard reducing balance amortization.
            </div>
          </div>
        </div>
      )}

      {/* 2. Percentage Calculator */}
      {activeTool === 'percentage' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs max-w-2xl space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Quick Percentage & Discount Calculator
          </h2>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span>What is</span>
            <input
              type="number"
              value={pctX}
              onChange={(e) => setPctX(parseFloat(e.target.value) || 0)}
              className="w-20 py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold tabular-nums"
            />
            <span>% of</span>
            <input
              type="number"
              value={pctY}
              onChange={(e) => setPctY(parseFloat(e.target.value) || 0)}
              className="w-32 py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold tabular-nums"
            />
            <span>?</span>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40">
            <div className="text-xs text-emerald-800 dark:text-emerald-300 font-medium">Result:</div>
            <div className="text-2xl font-extrabold text-emerald-950 dark:text-white tabular-nums mt-1">
              ₹{pctResult}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              If this is a discount, discounted price is ₹{(pctY - parseFloat(pctResult)).toFixed(2)}.
            </div>
          </div>
        </div>
      )}

      {/* 3. Age Calculator */}
      {activeTool === 'age' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs max-w-2xl space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Exact Age Calculator for Govt Exam Eligibility
          </h2>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Select Date of Birth (as per SSLC/10th marks card)
            </label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-3 gap-3 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-center">
            <div>
              <div className="text-xs text-slate-500">Years</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums mt-1">
                {age.years}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Months</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums mt-1">
                {age.months}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Days</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums mt-1">
                {age.days}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Savings Calculator */}
      {activeTool === 'savings' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="md:col-span-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Recurring Deposit (RD) & Post Office Savings
            </h2>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Monthly Deposit Amount (₹)
              </label>
              <input
                type="number"
                step="500"
                value={monthlyDeposit}
                onChange={(e) => setMonthlyDeposit(parseFloat(e.target.value) || 0)}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm tabular-nums"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Expected Interest Rate (% p.a.)
              </label>
              <input
                type="number"
                step="0.1"
                value={savingsRate}
                onChange={(e) => setSavingsRate(parseFloat(e.target.value) || 0)}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm tabular-nums"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Duration (Years)
              </label>
              <input
                type="number"
                min="1"
                max="25"
                value={savingsYears}
                onChange={(e) => setSavingsYears(parseFloat(e.target.value) || 1)}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm tabular-nums"
              />
            </div>
          </div>

          <div className="md:col-span-6 bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
            <div>
              <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">
                Estimated Maturity Value
              </div>
              <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
                ₹{Math.round(maturityAmount).toLocaleString('en-IN')}
              </div>

              <div className="space-y-3 mt-6 pt-6 border-t border-slate-200 dark:border-slate-700 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Money Deposited:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                    ₹{totalDeposited.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Interest Earned:</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    ₹{Math.round(savingsInterest).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-[11px] text-slate-400 mt-4">
              Post office 5-year RD and bank recurring deposit rate benchmark.
            </div>
          </div>
        </div>
      )}

      {/* 5. Weight & Crop Units */}
      {activeTool === 'units' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs max-w-2xl space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Crop Market Weight Unit Converter
          </h2>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Enter Weight in Kilograms (kg)
            </label>
            <input
              type="number"
              value={weightKg}
              onChange={(e) => setWeightKg(parseFloat(e.target.value) || 0)}
              className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm tabular-nums"
            />
          </div>

          <div className="grid grid-cols-3 gap-3 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-center">
            <div>
              <div className="text-xs text-slate-500">Quintals (ಕ್ವಿಂಟಾಲ್)</div>
              <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums mt-1">
                {(weightKg / 100).toFixed(2)}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">1 Quintal = 100 kg</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Metric Tonnes</div>
              <div className="text-xl font-bold text-sky-600 dark:text-sky-400 tabular-nums mt-1">
                {(weightKg / 1000).toFixed(3)}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">1 Tonne = 10 Quintals</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Grams</div>
              <div className="text-sm font-bold text-slate-900 dark:text-white tabular-nums mt-1 truncate">
                {(weightKg * 1000).toLocaleString('en-IN')} g
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">Base Metric</div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
