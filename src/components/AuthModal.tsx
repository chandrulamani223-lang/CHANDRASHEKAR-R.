import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, ShieldCheck, User, Sprout, GraduationCap, Briefcase, Lock } from 'lucide-react';
import { UserRole } from '../types';

export const AuthModal: React.FC = () => {
  const { openAuthModal, setOpenAuthModal, loginAs } = useApp();
  const [selectedRole, setSelectedRole] = useState<UserRole>('farmer');
  const [name, setName] = useState('Basavaraj Patil');
  const [district, setDistrict] = useState('Dharwad');

  if (!openAuthModal) return null;

  const handleStandardLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginAs(selectedRole, false);
    setOpenAuthModal(false);
  };

  const handleFounderLogin = () => {
    loginAs('admin', true);
    setOpenAuthModal(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={() => setOpenAuthModal(false)}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-sky-500 text-white flex items-center justify-center font-bold text-lg mb-3 shadow-sm">
            S
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Sign In to SMARTVILLAGE
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Access your personalized dashboard, saved schemes, and community bookmarks.
          </p>
        </div>

        {/* Quick Founder / Admin Passkey Card */}
        <div className="p-3.5 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 mb-6">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Founder Access
            </span>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono">
              chandrulamani792@gmail.com
            </span>
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-300 mb-2">
            Sign in as Chandru Lamani to manage published government schemes, moderate discussions, and view analytics.
          </p>
          <button
            type="button"
            onClick={handleFounderLogin}
            className="w-full py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shadow-xs transition-colors"
          >
            Sign In as Founder (Chandru Lamani)
          </button>
        </div>

        {/* Standard Citizen / Farmer Sign In */}
        <form onSubmit={handleStandardLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Select Your Role
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setSelectedRole('farmer')}
                className={`p-2.5 rounded-xl border text-left flex items-center gap-2 ${
                  selectedRole === 'farmer'
                    ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 font-bold'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Sprout className="w-3.5 h-3.5" />
                <span>Farmer (ರೈತ)</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole('student')}
                className={`p-2.5 rounded-xl border text-left flex items-center gap-2 ${
                  selectedRole === 'student'
                    ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 font-bold'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Student / Youth</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole('business')}
                className={`p-2.5 rounded-xl border text-left flex items-center gap-2 ${
                  selectedRole === 'business'
                    ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 font-bold'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Shop / Business</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole('citizen')}
                className={`p-2.5 rounded-xl border text-left flex items-center gap-2 ${
                  selectedRole === 'citizen'
                    ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 font-bold'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>General Citizen</span>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Your Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              District in Karnataka
            </label>
            <input
              type="text"
              required
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:text-white transition-colors"
          >
            Continue to SMARTVILLAGE
          </button>
        </form>

        <div className="mt-4 text-center text-[11px] text-slate-400">
          Public information and basic calculators remain 100% accessible without signing in.
        </div>

      </div>
    </div>
  );
};
