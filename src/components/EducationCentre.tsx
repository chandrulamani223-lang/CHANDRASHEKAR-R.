import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SCHOLARSHIPS_DATA } from '../data/mockData';
import { GraduationCap, BookOpen, Code, Compass, ExternalLink, CheckCircle2 } from 'lucide-react';

export const EducationCentre: React.FC = () => {
  const { isBookmarked, toggleBookmark } = useApp();
  const [eduTab, setEduTab] = useState<'scholarships' | 'programming' | 'guidance' | 'resources'>('scholarships');
  const [selectedQualification, setSelectedQualification] = useState<string>('12th / PUC');

  const careerRoadmaps: Record<string, { courses: string[]; exams: string[]; advice: string }> = {
    '10th Pass': {
      courses: [
        'Polytechnic 3-Year Diploma (Computer Science, Civil, Electrical, Mechanical)',
        'ITI Trades (Electrician, Fitter, Welder, COPA - Computer Operator)',
        'PUC Science (PCMB/PCMC), Commerce (EBAC), or Arts (HEPS)',
        'Paramedical Diploma (Lab Technician, X-Ray, Nursing Care)',
      ],
      exams: ['SSC GD Constable', 'Indian Army Agniveer Rally', 'India Post GDS', 'Railway RRB Group D'],
      advice: 'If aiming for technical jobs early, a 3-year Polytechnic Diploma or ITI trade offers direct employment and lateral entry into 2nd year Engineering.',
    },
    '12th / PUC': {
      courses: [
        'B.E. / B.Tech through Karnataka KCET / COMEDK or JEE Main',
        'B.Sc Computer Science / Data Science / Biotechnology',
        'BCA (Bachelor of Computer Applications) for software industry',
        'B.Com / BBA with CA Foundation / Banking Preparation',
        'B.A. with Civil Services (IAS/KAS) foundation',
      ],
      exams: ['NDA (National Defence Academy)', 'SSC CHSL', 'Karnataka Police Constable', 'KARTET / D.Ed'],
      advice: 'Apply for Karnataka SSP Post-Matric scholarship immediately upon college admission to receive fee reimbursement and hostel maintenance allowance.',
    },
    'Diploma / ITI': {
      courses: [
        'Lateral Entry B.E. / B.Tech into 3rd Semester through DCET Karnataka',
        'Advanced Apprenticeship in BHEL, BEL, ISRO, DRDO, or Tata Motors',
        'CNC Programming, PLC Automation, and Solar Installation Certifications',
      ],
      exams: ['Railway RRB Assistant Loco Pilot & Technician', 'Karnataka PWD Junior Engineer', 'KPTCL / BESCOM / HESCOM Junior Lineman / Station Operator'],
      advice: 'Register on NATS (National Apprenticeship Training Scheme) to earn a guaranteed monthly stipend while gaining hands-on industrial experience.',
    },
    'Graduate / Engineering': {
      courses: [
        'Full-Stack Web Development, Data Science, Cloud (AWS/GCP)',
        'M.Tech through GATE / PGCET',
        'MBA through CAT / Karnataka PGCET / KMAT',
        'B.Ed for High School Teacher Eligibility (GPSTR / KARTET)',
      ],
      exams: ['KPSC Gazetted Probationers (KAS)', 'Banking IBPS PO / Clerk / RRB Scale-1', 'SSC CGL', 'UPSC Civil Services (IAS/IPS)'],
      advice: 'Unemployed Karnataka graduates can enroll in Yuva Nidhi for ₹3,000/month while preparing for competitive exams or completing skill training.',
    },
  };

  const freeTechCourses = [
    {
      title: 'Complete Web Development (HTML, CSS, JavaScript, React)',
      platform: 'freeCodeCamp & MDN Web Docs',
      level: 'Beginner to Advanced',
      duration: 'Self-paced · 100% Free',
      url: 'https://www.freecodecamp.org',
      language: 'English & Hindi subtitles',
      tag: 'High Job Demand',
    },
    {
      title: 'Python for Beginners & Data Automation',
      platform: 'Python.org & Google Career Certificates (Coursera Free Audit)',
      level: 'Beginner',
      duration: '4-6 Weeks',
      url: 'https://www.python.org/about/gettingstarted/',
      language: 'English',
      tag: 'Foundational',
    },
    {
      title: 'Computer Fundamentals & Digital Office Skills',
      platform: 'PMGDisha (Pradhan Mantri Gramin Digital Saksharta Abhiyan)',
      level: 'Rural Citizens & Beginners',
      duration: '20 Hours',
      url: 'https://www.pmgdisha.in',
      language: 'Kannada, Hindi, English',
      tag: 'Government Certified',
    },
    {
      title: 'NPTEL & SWAYAM Online College Courses',
      platform: 'IITs & IISc Bangalore Consortium',
      level: 'Diploma, Degree & Engineering',
      duration: '8 to 12 Weeks per Semester',
      url: 'https://swayam.gov.in',
      language: 'English with Regional Transcripts',
      tag: 'Academic Credits (VTU/UGC)',
    },
  ];

  const currentRoadmap = careerRoadmaps[selectedQualification];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Header Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-8 bg-gradient-to-r from-sky-900 via-slate-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="lg:col-span-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-300 uppercase tracking-wider mb-2">
            <span>Vidya Kendra · Free Knowledge & Career Guidance</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
            Education, Scholarships & Skill Centre
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl mb-4">
            Helping rural and village students discover genuine scholarships, access world-class free technical education, and chart successful career paths from 10th standard through college graduation.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-sky-200">
            <span>Karnataka SSP Portal Verified</span>
            <span>·</span>
            <span>National Scholarship Portal (NSP)</span>
            <span>·</span>
            <span>Zero Subscription Fees</span>
          </div>
        </div>
        <div className="lg:col-span-4 hidden lg:block">
          <div className="rounded-2xl overflow-hidden border border-white/20 shadow-lg aspect-[4/3]">
            <img
              src="/src/assets/images/education_rural_empowerment_1793879496510.jpg"
              alt="Rural students learning with computers"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Segmented Control Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-4 mb-8 overflow-x-auto">
        <button
          onClick={() => setEduTab('scholarships')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            eduTab === 'scholarships'
              ? 'bg-sky-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Verified Scholarships
        </button>
        <button
          onClick={() => setEduTab('programming')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            eduTab === 'programming'
              ? 'bg-sky-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Free Tech & Coding Courses
        </button>
        <button
          onClick={() => setEduTab('guidance')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            eduTab === 'guidance'
              ? 'bg-sky-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Career Roadmaps by Qualification
        </button>
        <button
          onClick={() => setEduTab('resources')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            eduTab === 'resources'
              ? 'bg-sky-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Engineering & Academic Repositories
        </button>
      </div>

      {/* Tab 1: Scholarships */}
      {eduTab === 'scholarships' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCHOLARSHIPS_DATA.map((sch) => (
              <div
                key={sch.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">
                      {sch.providedBy}
                    </span>
                    <button
                      onClick={() => toggleBookmark(sch.id)}
                      className="text-xs text-slate-400 hover:text-sky-600"
                    >
                      {isBookmarked(sch.id) ? 'Saved' : 'Save'}
                    </button>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug mb-3">
                    {sch.name}
                  </h3>

                  <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300 mb-4">
                    <div>
                      <strong className="text-slate-900 dark:text-white">Award:</strong> {sch.amount}
                    </div>
                    <div>
                      <strong className="text-slate-900 dark:text-white">Target Category:</strong> {sch.eligibleCategory}
                    </div>
                    <div>
                      <strong className="text-slate-900 dark:text-white">Timeline:</strong> {sch.deadline}
                    </div>
                  </div>
                </div>

                <a
                  href={sch.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold hover:bg-sky-600 dark:hover:bg-sky-600 transition-colors"
                >
                  <span>Apply on Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 text-xs text-amber-900 dark:text-amber-300 flex items-center justify-between">
            <span>
              <strong>Crucial Advice for Students:</strong> Always seed your bank account with Aadhaar (NPCI mapping) at your home bank branch. 95% of scholarship delays occur due to inactive NPCI bank mapping.
            </span>
          </div>
        </div>
      )}

      {/* Tab 2: Free Programming & Tech Courses */}
      {eduTab === 'programming' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {freeTechCourses.map((c, i) => (
            <div
              key={i}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">{c.platform}</span>
                  <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md">
                    {c.tag}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                  {c.title}
                </h3>

                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-4">
                  <span>Level: {c.level}</span>
                  <span>·</span>
                  <span>{c.duration}</span>
                  <span>·</span>
                  <span>{c.language}</span>
                </div>
              </div>

              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold transition-colors"
              >
                <span>Start Learning for Free</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Career Roadmaps by Qualification */}
      {eduTab === 'guidance' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              Interactive Qualification-to-Career Navigator
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Select your current educational level to view verified career options, competitive government exams, and strategic next steps.
            </p>
          </div>

          {/* Qualification Selector */}
          <div className="flex flex-wrap gap-2 mb-8">
            {['10th Pass', '12th / PUC', 'Diploma / ITI', 'Graduate / Engineering'].map((qual) => (
              <button
                key={qual}
                onClick={() => setSelectedQualification(qual)}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors ${
                  selectedQualification === qual
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {qual}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                Recommended Study & Course Paths
              </h3>
              <ul className="space-y-2.5">
                {currentRoadmap.courses.map((course, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                Eligible Government Examinations
              </h3>
              <ul className="space-y-2.5">
                {currentRoadmap.exams.map((exam, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                    <span>{exam}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
                <strong>Strategic Advice:</strong> {currentRoadmap.advice}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Engineering & Academic Repositories */}
      {eduTab === 'resources' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            Engineering & Technical Learning Portals
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="https://vtu.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-sky-500 transition-colors block"
            >
              <div className="font-bold text-sm text-slate-900 dark:text-white">VTU E-Learning Portal</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Official syllabus, model question papers & video lectures for engineering students in Karnataka.
              </div>
            </a>

            <a
              href="https://dtek.karnataka.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-sky-500 transition-colors block"
            >
              <div className="font-bold text-sm text-slate-900 dark:text-white">Karnataka DTE Polytechnic</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Department of Technical Education curriculum, diploma exam schedules and results.
              </div>
            </a>

            <a
              href="https://ndl.iitkgp.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-sky-500 transition-colors block"
            >
              <div className="font-bold text-sm text-slate-900 dark:text-white">National Digital Library of India (NDLI)</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Free access to over 5 crore textbooks, research papers and school materials sponsored by Govt of India.
              </div>
            </a>
          </div>
        </div>
      )}

    </div>
  );
};
