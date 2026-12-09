import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SCHEMES_DATA, JOBS_DATA, COMMUNITY_QUESTIONS_DATA } from '../data/mockData';
import { ShieldCheck, Users, FileText, Briefcase, MessageSquare, Plus, Check, Trash2, AlertTriangle, Activity } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { currentUser, loginAs } = useApp();
  const [adminTab, setAdminTab] = useState<'overview' | 'schemes' | 'jobs' | 'moderation' | 'feedback'>('overview');

  // Simulated dynamic admin states
  const [schemes, setSchemes] = useState(SCHEMES_DATA);
  const [jobs, setJobs] = useState(JOBS_DATA);
  const [reportedPosts, setReportedPosts] = useState(
    COMMUNITY_QUESTIONS_DATA.map((q, idx) => (idx === 1 ? { ...q, isReported: true } : q))
  );

  // New Scheme Form Modal
  const [newSchemeTitle, setNewSchemeTitle] = useState('');
  const [newSchemeState, setNewSchemeState] = useState<'Karnataka' | 'Central'>('Karnataka');
  const [newSchemeCategory, setNewSchemeCategory] = useState<any>('farmer');
  const [newSchemeBenefit, setNewSchemeBenefit] = useState('');
  const [newSchemeLink, setNewSchemeLink] = useState('https://sevasindhu.karnataka.gov.in');

  const handleAddScheme = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSchemeTitle) return;

    const added = {
      id: `scheme-${Date.now()}`,
      title: newSchemeTitle,
      titleKn: newSchemeTitle,
      titleHi: newSchemeTitle,
      category: newSchemeCategory,
      state: newSchemeState,
      benefit: newSchemeBenefit,
      benefitKn: newSchemeBenefit,
      benefitHi: newSchemeBenefit,
      eligibility: ['Karnataka Resident', 'Valid Aadhaar and Ration Card'],
      eligibilityKn: ['ಕರ್ನಾಟಕದ ನಿವಾಸಿ'],
      eligibilityHi: ['कर्नाटक का निवासी'],
      documentsRequired: ['Aadhaar Card', 'Ration Card'],
      applicationProcess: 'Apply online through Seva Sindhu or Grama One.',
      officialLink: newSchemeLink,
      lastVerifiedDate: new Date().toISOString().split('T')[0],
      sourceAuthority: 'Govt of Karnataka / Central Portal',
    };

    setSchemes([added, ...schemes]);
    setNewSchemeTitle('');
    setNewSchemeBenefit('');
    alert('Scheme added to live directory successfully.');
  };

  const handleDeleteScheme = (id: string) => {
    if (confirm('Delete this government scheme from public directory?')) {
      setSchemes(schemes.filter((s) => s.id !== id));
    }
  };

  const handleApproveReport = (id: string) => {
    setReportedPosts(reportedPosts.map((p) => (p.id === id ? { ...p, isReported: false } : p)));
    alert('Content verified as safe.');
  };

  const handleRemoveReported = (id: string) => {
    setReportedPosts(reportedPosts.filter((p) => p.id !== id));
    alert('Inappropriate post removed permanently.');
  };

  // If not logged in as admin or founder
  if (!currentUser || (currentUser.role !== 'admin' && !currentUser.isFounder)) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-3xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 mx-auto flex items-center justify-center mb-4">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Administrator Access Required
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
          This portal uses Role-Based Access Control (RBAC). Only authorized administrators and founder Chandru Lamani can access moderation, user records, and database content updates.
        </p>

        <button
          onClick={() => loginAs('admin', true)}
          className="inline-flex items-center gap-2 py-3 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-md transition-colors"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Authenticate as Chandru Lamani (Founder & Admin)</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 bg-slate-900 text-white rounded-3xl p-6 sm:p-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Authorized Administration Console</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            SMARTVILLAGE Command & Moderation Centre
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Logged in as <strong>{currentUser.name}</strong> ({currentUser.email})
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-medium">
            System Status: Healthy
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-4 mb-8 overflow-x-auto">
        <button
          onClick={() => setAdminTab('overview')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            adminTab === 'overview'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Usage & Telemetry
        </button>
        <button
          onClick={() => setAdminTab('schemes')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            adminTab === 'schemes'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Manage Schemes ({schemes.length})
        </button>
        <button
          onClick={() => setAdminTab('moderation')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            adminTab === 'moderation'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Community Moderation
        </button>
      </div>

      {/* 1. Overview & Telemetry */}
      {adminTab === 'overview' && (
        <div className="space-y-8">
          {/* Key Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Public Citizens Assisted</div>
              <div className="text-3xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-2">
                48,290
              </div>
              <div className="text-xs text-emerald-600 mt-1 font-semibold">+18% this month</div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Active Govt Schemes</div>
              <div className="text-3xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-2">
                {schemes.length}
              </div>
              <div className="text-xs text-slate-500 mt-1">100% verified portals</div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Community Discussions</div>
              <div className="text-3xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-2">
                324
              </div>
              <div className="text-xs text-slate-500 mt-1">Moderated daily</div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">AI Queries Processed</div>
              <div className="text-3xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-2">
                14,920
              </div>
              <div className="text-xs text-emerald-600 mt-1 font-semibold">Gemini 3.8 Flash</div>
            </div>
          </div>

          {/* Activity Logs */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">
              Recent System & Content Audit Log
            </h2>
            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <span>Verified SSP Post-Matric Karnataka 2026 application cycle dates.</span>
                <span className="text-slate-400 font-mono">Today, 09:15</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <span>Updated PM-KISAN 19th installment eligibility checklist from pmkisan.gov.in.</span>
                <span className="text-slate-400 font-mono">Yesterday</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <span>Added 4 verified local services in Navalgund & Dharwad taluks.</span>
                <span className="text-slate-400 font-mono">2 days ago</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Manage Schemes */}
      {adminTab === 'schemes' && (
        <div className="space-y-8">
          
          {/* Add Scheme Form */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              Add Verified Government Scheme
            </h2>

            <form onSubmit={handleAddScheme} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Scheme Title
                  </label>
                  <input
                    type="text"
                    required
                    value={newSchemeTitle}
                    onChange={(e) => setNewSchemeTitle(e.target.value)}
                    placeholder="e.g. Karnataka Krishi Yantra Dhare"
                    className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Jurisdiction
                  </label>
                  <select
                    value={newSchemeState}
                    onChange={(e) => setNewSchemeState(e.target.value as any)}
                    className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    <option value="Karnataka">Karnataka State</option>
                    <option value="Central">Central Govt</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Primary Benefit Description
                </label>
                <textarea
                  rows={2}
                  required
                  value={newSchemeBenefit}
                  onChange={(e) => setNewSchemeBenefit(e.target.value)}
                  placeholder="e.g. Subsidized hiring of tractors, power tillers, and harvesters for small farmers."
                  className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Official Portal URL
                </label>
                <input
                  type="url"
                  required
                  value={newSchemeLink}
                  onChange={(e) => setNewSchemeLink(e.target.value)}
                  className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
              >
                <Plus className="w-4 h-4" />
                <span>Publish to Public Guide</span>
              </button>
            </form>
          </div>

          {/* Current Schemes List */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">
              Current Published Schemes ({schemes.length})
            </h2>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {schemes.map((s) => (
                <div key={s.id} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">{s.title}</span>
                    <span className="text-slate-400 ml-2">({s.state})</span>
                  </div>
                  <button
                    onClick={() => handleDeleteScheme(s.id)}
                    className="text-red-500 hover:text-red-700 p-1"
                    title="Delete Scheme"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. Moderation */}
      {adminTab === 'moderation' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2">
            Reported Content & Community Moderation
          </h2>
          <p className="text-xs text-slate-500 mb-6">
            Review user-flagged posts to keep discussions polite, authentic, and free of spam or unauthorized loan schemes.
          </p>

          <div className="space-y-4">
            {reportedPosts.filter((p) => p.isReported).length === 0 ? (
              <div className="text-xs text-slate-500 py-6 text-center">
                All community content is clean. No pending flags.
              </div>
            ) : (
              reportedPosts
                .filter((p) => p.isReported)
                .map((post) => (
                  <div
                    key={post.id}
                    className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">{post.question}</div>
                      <div className="text-slate-500 mt-1">
                        Reported by community · Author: {post.authorName} ({post.authorDistrict})
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleApproveReport(post.id)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium"
                      >
                        Approve Post
                      </button>
                      <button
                        onClick={() => handleRemoveReported(post.id)}
                        className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-medium"
                      >
                        Delete Post
                      </button>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      )}

    </div>
  );
};
