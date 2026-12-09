import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { COMMUNITY_QUESTIONS_DATA } from '../data/mockData';
import { CommunityQuestion } from '../types';
import { MessageSquare, ThumbsUp, Flag, Send, Plus, Search, ShieldCheck } from 'lucide-react';

export const CommunitySection: React.FC = () => {
  const { currentUser, setOpenAuthModal } = useApp();
  const [questions, setQuestions] = useState<CommunityQuestion[]>(COMMUNITY_QUESTIONS_DATA);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState<string>('');
  const [showAskModal, setShowAskModal] = useState<boolean>(false);
  const [reportModalQId, setReportModalQId] = useState<string | null>(null);

  // New Question Form State
  const [newQuestionText, setNewQuestionText] = useState('');
  const [newQuestionDetails, setNewQuestionDetails] = useState('');
  const [newQuestionCategory, setNewQuestionCategory] = useState<any>('Agriculture');

  const categories = ['All', 'Agriculture', 'Government Schemes', 'Education', 'Jobs', 'Local Business'];

  const filteredQuestions = questions.filter((q) => {
    const matchesCat = selectedCategory === 'All' || q.category === selectedCategory;
    const matchesSearch =
      !searchTerm ||
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.details?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleLike = (id: string) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === id) {
          return { ...q, likes: q.likes + 1 };
        }
        return q;
      })
    );
  };

  const handleAddReply = (questionId: string) => {
    if (!replyText.trim()) return;

    if (!currentUser) {
      setOpenAuthModal(true);
      return;
    }

    const newAnswer = {
      id: `ans-${Date.now()}`,
      authorName: currentUser.name,
      authorRole: currentUser.isFounder ? 'Founder & Creator' : currentUser.role === 'farmer' ? 'Experienced Farmer' : 'Citizen Member',
      content: replyText.trim(),
      createdAt: 'Just now',
      isVerifiedExpert: currentUser.isFounder || currentUser.role === 'admin',
    };

    setQuestions(
      questions.map((q) => {
        if (q.id === questionId) {
          return { ...q, answers: [...q.answers, newAnswer] };
        }
        return q;
      })
    );

    setReplyText('');
    setActiveQuestionId(null);
  };

  const handleCreateQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;

    if (!currentUser) {
      setOpenAuthModal(true);
      return;
    }

    const newQ: CommunityQuestion = {
      id: `q-${Date.now()}`,
      authorName: currentUser.name,
      authorDistrict: currentUser.district || 'Karnataka',
      category: newQuestionCategory,
      question: newQuestionText.trim(),
      details: newQuestionDetails.trim(),
      createdAt: 'Just now',
      likes: 0,
      answers: [],
    };

    setQuestions([newQ, ...questions]);
    setShowAskModal(false);
    setNewQuestionText('');
    setNewQuestionDetails('');
  };

  const handleReport = (id: string) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === id) {
          return { ...q, isReported: true };
        }
        return q;
      })
    );
    setReportModalQId(null);
    alert('Thank you. This question has been flagged for administrator review.');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1">
            <span>Grama Samvada · Citizen Community Q&A</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Community Knowledge Exchange
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Ask questions, help fellow villagers, and share genuine verified agricultural & civic experiences.
          </p>
        </div>

        <button
          onClick={() => {
            if (!currentUser) {
              setOpenAuthModal(true);
            } else {
              setShowAskModal(true);
            }
          }}
          className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-colors whitespace-nowrap self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Ask a Question</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mb-8">
        <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search discussions..."
            className="py-1.5 pl-8 pr-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {filteredQuestions.map((q) => (
          <div
            key={q.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs"
          >
            {/* Question Author & Category */}
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-700 dark:text-slate-300">{q.authorName}</span>
                <span>·</span>
                <span>{q.authorDistrict}</span>
                <span>·</span>
                <span>{q.createdAt}</span>
              </div>
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md">
                {q.category}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-2">
              {q.question}
            </h3>

            {q.details && (
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                {q.details}
              </p>
            )}

            {/* Actions Bar */}
            <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3 text-xs text-slate-500">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleLike(q.id)}
                  className="flex items-center gap-1.5 hover:text-emerald-600 transition-colors"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span className="tabular-nums font-semibold">{q.likes}</span>
                </button>

                <button
                  onClick={() => setActiveQuestionId(activeQuestionId === q.id ? null : q.id)}
                  className="flex items-center gap-1.5 hover:text-emerald-600 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{q.answers.length} Answers</span>
                </button>
              </div>

              <button
                onClick={() => setReportModalQId(q.id)}
                className="text-slate-400 hover:text-red-500 transition-colors"
                title="Report inappropriate content"
              >
                <Flag className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Answers Section */}
            {q.answers.length > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                {q.answers.map((ans) => (
                  <div
                    key={ans.id}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-xs"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <strong className="text-slate-900 dark:text-white">{ans.authorName}</strong>
                        {ans.isVerifiedExpert && (
                          <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.2 rounded">
                            <ShieldCheck className="w-3 h-3" />
                            Verified Voice
                          </span>
                        )}
                        <span className="text-slate-400 text-[11px]">({ans.authorRole})</span>
                      </div>
                      <span className="text-slate-400 text-[11px]">{ans.createdAt}</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-200 leading-relaxed mt-1">
                      {ans.content}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Answer Input Box */}
            {activeQuestionId === q.id && (
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write a helpful, respectful answer..."
                  className="flex-1 py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                />
                <button
                  onClick={() => handleAddReply(q.id)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                >
                  Post Answer
                </button>
              </div>
            )}

          </div>
        ))}
      </div>

      {/* Ask Question Modal */}
      {showAskModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              Ask the SMARTVILLAGE Community
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Your question will be visible to fellow farmers, students, and local experts.
            </p>

            <form onSubmit={handleCreateQuestion} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Category
                </label>
                <select
                  value={newQuestionCategory}
                  onChange={(e) => setNewQuestionCategory(e.target.value)}
                  className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                >
                  <option value="Agriculture">Agriculture & Crops</option>
                  <option value="Government Schemes">Government Schemes</option>
                  <option value="Education">Education & Scholarships</option>
                  <option value="Jobs">Jobs & Recruitment</option>
                  <option value="Local Business">Local Business</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Your Question Title
                </label>
                <input
                  type="text"
                  required
                  value={newQuestionText}
                  onChange={(e) => setNewQuestionText(e.target.value)}
                  placeholder="e.g. What is the deadline for SSP scholarship in 2026?"
                  className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Additional Details / Background (Optional)
                </label>
                <textarea
                  rows={3}
                  value={newQuestionDetails}
                  onChange={(e) => setNewQuestionDetails(e.target.value)}
                  placeholder="Mention your taluk/district or specific crop variety..."
                  className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAskModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                >
                  Publish Question
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Report Confirmation Modal */}
      {reportModalQId && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-sm w-full shadow-2xl text-center">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
              Report Community Content
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mb-6">
              Do you want to report this post to the administrator for moderation review?
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setReportModalQId(null)}
                className="px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={() => handleReport(reportModalQId)}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-red-600 hover:bg-red-700 text-white"
              >
                Confirm Report
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
