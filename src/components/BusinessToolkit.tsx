import React, { useState } from 'react';
import { InvoiceItem } from '../types';
import { Receipt, Calculator, PieChart, Printer, Plus, Trash2, CheckCircle2 } from 'lucide-react';

export const BusinessToolkit: React.FC = () => {
  const [bizTab, setBizTab] = useState<'invoice' | 'profit' | 'expenses' | 'guidance'>('invoice');

  // 1. Invoice Generator State
  const [invoiceNumber, setInvoiceNumber] = useState('INV-2026-0042');
  const [invoiceDate, setInvoiceDate] = useState('2026-11-05');
  const [sellerName, setSellerName] = useState('Sri Maruthi Agro & General Stores');
  const [sellerGstin, setSellerGstin] = useState('29ABCDE1234F1Z5');
  const [sellerAddress, setSellerAddress] = useState('Main Bazaar, Navalgund, Dharwad Dist, Karnataka');
  const [buyerName, setBuyerName] = useState('Kavitha Farmers Cooperative');
  const [buyerAddress, setBuyerAddress] = useState('Alnavar Road, Dharwad');

  const [items, setItems] = useState<InvoiceItem[]>([
    { id: '1', description: 'Certified Ragi Seeds (GPU-28)', hsnCode: '1209', quantity: 10, rate: 120, gstPercent: 0 },
    { id: '2', description: 'Bio-Organic Neem Fertilizer 50kg', hsnCode: '3101', quantity: 5, rate: 650, gstPercent: 5 },
    { id: '3', description: 'Sprayer Nozzle & Drip Fittings', hsnCode: '8424', quantity: 2, rate: 850, gstPercent: 12 },
  ]);

  const addItem = () => {
    setItems([
      ...items,
      {
        id: `item-${Date.now()}`,
        description: 'New Item / Service',
        hsnCode: '',
        quantity: 1,
        rate: 500,
        gstPercent: 18,
      },
    ]);
  };

  const removeItem = (id: string) => {
    if (items.length <= 1) return;
    setItems(items.filter((item) => item.id !== id));
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: any) => {
    setItems(
      items.map((it) => {
        if (it.id === id) {
          return { ...it, [field]: value };
        }
        return it;
      })
    );
  };

  // Calculations
  const subtotal = items.reduce((acc, it) => acc + it.quantity * it.rate, 0);
  const totalTax = items.reduce((acc, it) => acc + (it.quantity * it.rate * it.gstPercent) / 100, 0);
  const grandTotal = subtotal + totalTax;

  // 2. Profit & Margin Calculator State
  const [costPrice, setCostPrice] = useState<number>(450);
  const [sellingPrice, setSellingPrice] = useState<number>(600);
  const grossProfit = sellingPrice - costPrice;
  const profitMarginPercent = sellingPrice > 0 ? ((grossProfit / sellingPrice) * 100).toFixed(1) : '0';
  const markupPercent = costPrice > 0 ? ((grossProfit / costPrice) * 100).toFixed(1) : '0';

  // 3. Simple Expense Tracker State
  const [expenses, setExpenses] = useState([
    { id: '1', category: 'Raw Materials / Inventory', amount: 18500 },
    { id: '2', category: 'Worker Wages & Daily Labor', amount: 8000 },
    { id: '3', category: 'Shop Rent & Electricity', amount: 4500 },
    { id: '4', category: 'Transportation & Fuel', amount: 2200 },
  ]);
  const totalExpenses = expenses.reduce((a, b) => a + b.amount, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-sm mb-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider mb-2">
            <span>Vyapara Mitra · Village & Small Business Toolkit</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
            Business Toolkit & Free GST Invoice Generator
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Generate clean, professional printable invoices, calculate exact profit margins and markups, track operational expenses, and discover official MSME Udyam registration steps.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-4 mb-8 overflow-x-auto no-print">
        <button
          onClick={() => setBizTab('invoice')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            bizTab === 'invoice'
              ? 'bg-sky-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          GST Invoice Maker
        </button>
        <button
          onClick={() => setBizTab('profit')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            bizTab === 'profit'
              ? 'bg-sky-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Margin & Markup Calculator
        </button>
        <button
          onClick={() => setBizTab('expenses')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            bizTab === 'expenses'
              ? 'bg-sky-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Expense Tracker
        </button>
        <button
          onClick={() => setBizTab('guidance')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            bizTab === 'guidance'
              ? 'bg-sky-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          MSME & Loan Guidance
        </button>
      </div>

      {/* Tab 1: GST Invoice Maker */}
      {bizTab === 'invoice' && (
        <div className="space-y-8">
          
          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 no-print">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Fill in your details below or edit directly. Click Print to export a clean GST invoice.
            </span>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 py-2 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold shadow-sm transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Download PDF Invoice</span>
            </button>
          </div>

          {/* Printable Invoice Container */}
          <div className="bg-white text-slate-900 border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm print:m-0 print:p-0 print:border-none print:shadow-none">
            
            {/* Invoice Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 border-b border-slate-200 pb-6 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Tax Invoice / Bill of Supply</span>
                <input
                  type="text"
                  value={sellerName}
                  onChange={(e) => setSellerName(e.target.value)}
                  className="block text-xl sm:text-2xl font-black text-slate-900 w-full mt-1 focus:outline-none focus:bg-slate-50 rounded"
                />
                <input
                  type="text"
                  value={sellerAddress}
                  onChange={(e) => setSellerAddress(e.target.value)}
                  className="block text-xs text-slate-600 w-full mt-1 focus:outline-none focus:bg-slate-50 rounded"
                />
                <div className="text-xs text-slate-500 mt-1">
                  GSTIN: <input
                    type="text"
                    value={sellerGstin}
                    onChange={(e) => setSellerGstin(e.target.value)}
                    className="font-mono text-xs text-slate-700 focus:outline-none focus:bg-slate-50 px-1 rounded"
                  />
                </div>
              </div>

              <div className="sm:text-right space-y-1 text-xs">
                <div>
                  <span className="text-slate-500">Invoice No: </span>
                  <input
                    type="text"
                    value={invoiceNumber}
                    onChange={(e) => setInvoiceNumber(e.target.value)}
                    className="font-bold text-slate-900 sm:text-right focus:outline-none focus:bg-slate-50 px-1 rounded"
                  />
                </div>
                <div>
                  <span className="text-slate-500">Date: </span>
                  <input
                    type="date"
                    value={invoiceDate}
                    onChange={(e) => setInvoiceDate(e.target.value)}
                    className="font-medium text-slate-800 sm:text-right focus:outline-none focus:bg-slate-50 px-1 rounded"
                  />
                </div>
              </div>
            </div>

            {/* Bill To */}
            <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                Billed To (Customer Details)
              </div>
              <input
                type="text"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="Customer or Business Name"
                className="w-full text-sm font-bold text-slate-900 bg-transparent focus:outline-none focus:bg-white rounded px-1"
              />
              <input
                type="text"
                value={buyerAddress}
                onChange={(e) => setBuyerAddress(e.target.value)}
                placeholder="Customer Address / Phone"
                className="w-full text-xs text-slate-600 bg-transparent focus:outline-none focus:bg-white rounded px-1 mt-1"
              />
            </div>

            {/* Items Table */}
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-300 text-slate-500 uppercase tracking-wider text-[11px]">
                    <th className="py-2.5 px-2">#</th>
                    <th className="py-2.5 px-2">Description</th>
                    <th className="py-2.5 px-2">HSN</th>
                    <th className="py-2.5 px-2 text-right">Qty</th>
                    <th className="py-2.5 px-2 text-right">Rate (₹)</th>
                    <th className="py-2.5 px-2 text-right">GST %</th>
                    <th className="py-2.5 px-2 text-right">Amount (₹)</th>
                    <th className="py-2.5 px-2 text-center no-print">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {items.map((item, idx) => {
                    const rowAmount = item.quantity * item.rate + (item.quantity * item.rate * item.gstPercent) / 100;
                    return (
                      <tr key={item.id} className="hover:bg-slate-50/50">
                        <td className="py-2.5 px-2 text-slate-400">{idx + 1}</td>
                        <td className="py-2.5 px-2">
                          <input
                            type="text"
                            value={item.description}
                            onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                            className="w-full font-medium text-slate-800 bg-transparent focus:outline-none focus:bg-white rounded px-1"
                          />
                        </td>
                        <td className="py-2.5 px-2">
                          <input
                            type="text"
                            value={item.hsnCode}
                            onChange={(e) => updateItem(item.id, 'hsnCode', e.target.value)}
                            className="w-16 font-mono text-slate-600 bg-transparent focus:outline-none focus:bg-white rounded px-1"
                          />
                        </td>
                        <td className="py-2.5 px-2 text-right">
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 1)}
                            className="w-16 text-right font-medium text-slate-800 bg-transparent focus:outline-none focus:bg-white rounded px-1 tabular-nums"
                          />
                        </td>
                        <td className="py-2.5 px-2 text-right">
                          <input
                            type="number"
                            value={item.rate}
                            onChange={(e) => updateItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
                            className="w-20 text-right font-medium text-slate-800 bg-transparent focus:outline-none focus:bg-white rounded px-1 tabular-nums"
                          />
                        </td>
                        <td className="py-2.5 px-2 text-right">
                          <select
                            value={item.gstPercent}
                            onChange={(e) => updateItem(item.id, 'gstPercent', parseFloat(e.target.value) || 0)}
                            className="text-right text-xs bg-transparent focus:outline-none focus:bg-white rounded px-1"
                          >
                            <option value="0">0%</option>
                            <option value="5">5%</option>
                            <option value="12">12%</option>
                            <option value="18">18%</option>
                            <option value="28">28%</option>
                          </select>
                        </td>
                        <td className="py-2.5 px-2 text-right font-semibold text-slate-900 tabular-nums">
                          ₹{rowAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                        </td>
                        <td className="py-2.5 px-2 text-center no-print">
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="text-slate-400 hover:text-red-500"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5 mx-auto" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Add Item Button */}
            <div className="mb-6 no-print">
              <button
                type="button"
                onClick={addItem}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-sky-700"
              >
                <Plus className="w-4 h-4" />
                <span>Add Item Line</span>
              </button>
            </div>

            {/* Totals Summary */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-6 border-t border-slate-200 pt-6">
              <div className="text-xs text-slate-500 space-y-1">
                <div>Terms: Payment due within 15 days of invoice date.</div>
                <div>Thank you for your business!</div>
              </div>

              <div className="w-full sm:w-64 space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span className="font-semibold tabular-nums">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Total Tax (GST):</span>
                  <span className="font-semibold tabular-nums">₹{totalTax.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base font-bold text-slate-900 border-t border-slate-200 pt-2">
                  <span>Grand Total:</span>
                  <span className="tabular-nums">₹{grandTotal.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>

            {/* Sign-off */}
            <div className="mt-12 pt-6 border-t border-slate-100 flex justify-between items-end text-xs text-slate-400">
              <span>Generated on SMARTVILLAGE Platform</span>
              <div className="text-right">
                <div className="border-t border-slate-400 pt-1 text-slate-800 font-semibold w-40 text-center">
                  Authorized Signatory
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Tab 2: Profit Margin & Markup Calculator */}
      {bizTab === 'profit' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs max-w-2xl">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            Profit Margin & Markup Calculator
          </h2>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Cost Price (₹) - What you paid to acquire or produce
              </label>
              <input
                type="number"
                value={costPrice}
                onChange={(e) => setCostPrice(parseFloat(e.target.value) || 0)}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white tabular-nums"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Selling Price (₹) - What customer pays
              </label>
              <input
                type="number"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(parseFloat(e.target.value) || 0)}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-center">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Net Profit</div>
              <div className="text-base sm:text-lg font-bold text-emerald-600 dark:text-emerald-400 tabular-nums mt-1">
                ₹{grossProfit.toLocaleString('en-IN')}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Profit Margin</div>
              <div className="text-base sm:text-lg font-bold text-sky-600 dark:text-sky-400 tabular-nums mt-1">
                {profitMarginPercent}%
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Markup</div>
              <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tabular-nums mt-1">
                {markupPercent}%
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Expense Tracker */}
      {bizTab === 'expenses' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs max-w-2xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Monthly Business Expense Breakdown
            </h2>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Total: ₹{totalExpenses.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="space-y-3 mb-6">
            {expenses.map((exp, idx) => (
              <div
                key={exp.id}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs"
              >
                <span className="font-medium text-slate-800 dark:text-slate-200">{exp.category}</span>
                <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                  ₹{exp.amount.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: MSME & Loan Guidance */}
      {bizTab === 'guidance' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            Government Registration & Loan Steps for Rural Businesses
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                1. Udyam MSME Registration
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                100% free official portal (udyamregistration.gov.in) to register micro and small enterprises. Only Aadhaar card and PAN required.
              </p>
              <div className="text-[11px] text-emerald-600 font-semibold">Eligibility: All small shops & units</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                2. PM Mudra Loan (PMMY)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                Shishu loans up to ₹50,000 without collateral for tea stalls, grocery stores, tailor shops, and repair units with lowest bank interest.
              </p>
              <div className="text-[11px] text-emerald-600 font-semibold">Available at: Any Grameena/Nationalized Bank</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                3. FSSAI Basic Food License
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                Mandatory for food processors, dairy units, and village snacks at ₹100 annual fee through foscos.fssai.gov.in.
              </p>
              <div className="text-[11px] text-emerald-600 font-semibold">Prevents illegal penalties</div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
