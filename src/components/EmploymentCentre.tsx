import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { JOBS_DATA } from '../data/mockData';
import { Briefcase, FileText, CheckCircle, Search, Filter, Printer, ExternalLink, Download } from 'lucide-react';

export const EmploymentCentre: React.FC = () => {
  const { searchQuery, isBookmarked, toggleBookmark } = useApp();
  const [empTab, setEmpTab] = useState<'jobs' | 'resume' | 'interview' | 'skills'>('jobs');

  // Job Filters
  const [filterType, setFilterType] = useState<string>('All');
  const [filterQual, setFilterQual] = useState<string>('All');

  // Resume Builder Form State
  const [resumeData, setResumeData] = useState({
    fullName: 'Anand K. Patil',
    email: 'anand.patil@example.com',
    phone: '+91 98450 11223',
    villageTaluk: 'Navalgund, Dist. Dharwad, Karnataka',
    objective: 'Diligent and motivated individual seeking a responsible position in customer support, administration, or technical operations where I can contribute to organizational growth.',
    qualification: 'Diploma in Electrical & Electronics / B.Com Graduate',
    institution: 'Government Polytechnic, Dharwad (2024)',
    percentage: '76.4%',
    skills: 'Computer Basics (MS Office, Tally Prime), Kannada & English typing, Solar installation basics, Customer Service',
    languages: 'Kannada (Native), English (Proficient), Hindi (Conversational)',
    experience: '6 Months Apprentice at Hubballi Electrical Services (Maintenance & Billing support)',
    declaration: 'I hereby declare that the information provided above is true and authentic to the best of my knowledge.',
  });

  const [resumeGenerated, setResumeGenerated] = useState(false);

  const filteredJobs = JOBS_DATA.filter((job) => {
    const matchesSearch =
      !searchQuery ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = filterType === 'All' || job.jobType === filterType;
    const matchesQual = filterQual === 'All' || job.qualification === filterQual;

    return matchesSearch && matchesType && matchesQual;
  });

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-sm mb-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
            <span>Udyoga Kendra · Employment & Career Empowerment</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
            Employment, Jobs & Free Resume Builder
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Find authentic government recruitment alerts (KPSC, Railways, Post Office) and local private jobs, build a professional resume for free, and prepare for interviews with confidence.
          </p>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-4 mb-8 overflow-x-auto">
        <button
          onClick={() => setEmpTab('jobs')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            empTab === 'jobs'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Recruitment Openings ({filteredJobs.length})
        </button>
        <button
          onClick={() => setEmpTab('resume')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            empTab === 'resume'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Free Resume Builder
        </button>
        <button
          onClick={() => setEmpTab('interview')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            empTab === 'interview'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Interview Preparation
        </button>
        <button
          onClick={() => setEmpTab('skills')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            empTab === 'skills'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Skill Development (PMKVY)
        </button>
      </div>

      {/* Tab 1: Job Openings */}
      {empTab === 'jobs' && (
        <div className="space-y-6">
          
          {/* Filters Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Sector:</span>
              {['All', 'Government', 'Private'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                    filterType === type
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Qualification:</span>
              <select
                value={filterQual}
                onChange={(e) => setFilterQual(e.target.value)}
                className="py-1.5 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white"
              >
                <option value="All">All Qualifications</option>
                <option value="10th Pass">10th Pass</option>
                <option value="12th Pass / PUC">12th Pass / PUC</option>
                <option value="ITI / Diploma">ITI / Diploma</option>
                <option value="Graduate">Graduate</option>
              </select>
            </div>
          </div>

          {/* Job Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      {job.organization}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {job.jobType}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {job.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4 line-clamp-2">
                    {job.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div>
                      <span className="text-slate-400 block text-[11px]">Salary / Pay</span>
                      <strong className="text-slate-900 dark:text-white">{job.salaryOrStipend}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[11px]">Eligibility</span>
                      <strong className="text-slate-900 dark:text-white">{job.qualification}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[11px]">Location</span>
                      <span>{job.location}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[11px]">Application Deadline</span>
                      <span className="text-red-500 font-medium">{job.lastDate}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <button
                    onClick={() => toggleBookmark(job.id)}
                    className="text-xs font-medium text-slate-500 hover:text-emerald-600"
                  >
                    {isBookmarked(job.id) ? 'Saved to Bookmarks' : 'Save Job'}
                  </button>

                  <a
                    href={job.officialApplyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 py-2 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                  >
                    <span>Official Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-xs text-slate-600 dark:text-slate-300 text-center">
            SMARTVILLAGE only lists official notification links from authorized public recruitment portals. Never pay money to any middleman or unauthorized agency.
          </div>
        </div>
      )}

      {/* Tab 2: Free Resume Builder */}
      {empTab === 'resume' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Input Form */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4 no-print">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Fill Your Resume Details
            </h2>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                value={resumeData.fullName}
                onChange={(e) => setResumeData({ ...resumeData, fullName: e.target.value })}
                className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Mobile Number</label>
                <input
                  type="text"
                  value={resumeData.phone}
                  onChange={(e) => setResumeData({ ...resumeData, phone: e.target.value })}
                  className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email</label>
                <input
                  type="email"
                  value={resumeData.email}
                  onChange={(e) => setResumeData({ ...resumeData, email: e.target.value })}
                  className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Village / Taluk / District</label>
              <input
                type="text"
                value={resumeData.villageTaluk}
                onChange={(e) => setResumeData({ ...resumeData, villageTaluk: e.target.value })}
                className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Highest Qualification</label>
              <input
                type="text"
                value={resumeData.qualification}
                onChange={(e) => setResumeData({ ...resumeData, qualification: e.target.value })}
                className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">College / School</label>
                <input
                  type="text"
                  value={resumeData.institution}
                  onChange={(e) => setResumeData({ ...resumeData, institution: e.target.value })}
                  className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Score / Percentage</label>
                <input
                  type="text"
                  value={resumeData.percentage}
                  onChange={(e) => setResumeData({ ...resumeData, percentage: e.target.value })}
                  className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Key Skills</label>
              <textarea
                rows={2}
                value={resumeData.skills}
                onChange={(e) => setResumeData({ ...resumeData, skills: e.target.value })}
                className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Work / Internship Experience</label>
              <textarea
                rows={2}
                value={resumeData.experience}
                onChange={(e) => setResumeData({ ...resumeData, experience: e.target.value })}
                className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handlePrintResume}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-colors"
              >
                <Printer className="w-4 h-4" />
                <span>Print or Save as PDF Resume</span>
              </button>
            </div>
          </div>

          {/* Right: Clean A4 Printable Preview */}
          <div className="lg:col-span-7 bg-white text-slate-900 border border-slate-300 rounded-3xl p-8 sm:p-10 shadow-lg min-h-[600px] flex flex-col justify-between print:m-0 print:p-0 print:border-none print:shadow-none">
            <div className="space-y-6">
              
              {/* Header */}
              <div className="border-b-2 border-slate-800 pb-4">
                <h1 className="text-2xl font-black text-slate-950 uppercase tracking-tight">
                  {resumeData.fullName || 'YOUR NAME'}
                </h1>
                <div className="text-xs text-slate-600 mt-1 flex flex-wrap gap-2">
                  <span>{resumeData.phone}</span>
                  <span>|</span>
                  <span>{resumeData.email}</span>
                  <span>|</span>
                  <span>{resumeData.villageTaluk}</span>
                </div>
              </div>

              {/* Career Objective */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                  Career Objective
                </h2>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {resumeData.objective}
                </p>
              </div>

              {/* Education */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                  Education & Qualifications
                </h2>
                <div className="text-xs text-slate-800">
                  <div className="font-bold">{resumeData.qualification}</div>
                  <div className="text-slate-600">{resumeData.institution} · Score: {resumeData.percentage}</div>
                </div>
              </div>

              {/* Technical & Personal Skills */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                  Skills & Capabilities
                </h2>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {resumeData.skills}
                </p>
              </div>

              {/* Languages */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                  Languages Known
                </h2>
                <p className="text-xs text-slate-700">
                  {resumeData.languages}
                </p>
              </div>

              {/* Experience */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                  Experience / Projects
                </h2>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {resumeData.experience}
                </p>
              </div>

              {/* Declaration */}
              <div className="pt-4 border-t border-slate-200">
                <p className="text-[11px] text-slate-600 italic">
                  {resumeData.declaration}
                </p>
                <div className="mt-4 text-xs font-semibold text-slate-800">
                  Signature: {resumeData.fullName}
                </div>
              </div>

            </div>

            <div className="text-[10px] text-slate-400 text-center pt-6 border-t border-slate-200 print:hidden">
              Formatted by SMARTVILLAGE Free Career Engine · www.smartvillage.in
            </div>
          </div>

        </div>
      )}

      {/* Tab 3: Interview Preparation */}
      {empTab === 'interview' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              Top Interview Preparation Guide for Rural Candidates
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Practical strategies to succeed in private and public interviews without nervousness.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                1. "Tell me about yourself" (ನನ್ನ ಬಗ್ಗೆ ಪರಿಚಯ)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Start with your name, native district in Karnataka, highest education, key practical skills (e.g. computer operations, accounting, customer interaction), and why you want this specific job. Keep it under 90 seconds.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                2. Body Language & Confidence
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Wear clean formal clothes. Greet the panel with a warm "Namaskara" or "Good morning". Maintain natural eye contact, sit straight without fidgeting, and if you do not know an answer, politely say: "I am not familiar with this topic currently, but I am eager to learn."
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                3. Overcoming Language Hesitation
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                If interviewing in English, speak slowly and clearly. Employers value sincerity, discipline, and willingness to work hard more than sophisticated accent.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Skill Development (PMKVY) */}
      {empTab === 'skills' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            Government Skill Development Centres
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href="https://www.pmkvyofficial.org"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition-colors block"
            >
              <div className="font-bold text-sm text-slate-900 dark:text-white">PMKVY 4.0 (Skill India Digital)</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Free industry-recognized vocational certifications in Drone piloting, Solar installation, CNC operations, and Healthcare assistance with placement support.
              </div>
            </a>

            <a
              href="https://kaushalkar.karnataka.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition-colors block"
            >
              <div className="font-bold text-sm text-slate-900 dark:text-white">Kaushalya Karnataka Portal</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Karnataka Skill Development Corporation training programs in taluk centers with free training and travel allowances.
              </div>
            </a>
          </div>
        </div>
      )}

    </div>
  );
};
