'use client';

import React, { useState, useEffect } from 'react';
import {
  Search,
  PlusCircle,
  Award,
  BookOpen,
  X,
  ThumbsUp,
  ThumbsDown,
  Volume2,
  FileSpreadsheet,
  Download,
  Sparkles,
  ArrowRight,
  Info,
} from 'lucide-react';
import { TechTerm, TechCategory } from '@/lib/types';
import { exportTermsToCsv, exportTermsToJson } from '@/lib/exportUtils';
import {
  MugguMandala,
  SankranthiSugarcane,
  SankranthiPot,
  SankranthiKite,
  MugguDivider,
} from '@/components/SankranthiMotifs';

function useIsClient() {
  return React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

// Initial fallback seed (1 real vote, starts in feed)
const FALLBACK_SEED: TechTerm[] = [
  {
    id: 'term_railway_station',
    englishTerm: 'Railway Station',
    englishDefinition: 'A place where trains regularly stop for passengers to get on and off or for goods to be loaded.',
    category: 'దైనందిన సాంకేతికత',
    requestedBy: 'భాషాభిమాని',
    createdAt: new Date().toISOString(),
    proposals: [
      {
        id: 'prop_railurevu',
        termId: 'term_railway_station',
        teluguWord: 'రైలురేవు',
        pronunciation: 'Railurevu',
        meaning: 'ఓడలు ఆగే రేవు (port/harbor) లాగే రైళ్లు ఆగి ప్రయాణికులు ఎక్కిదిగే స్థావరం. చిన్నదైన, సహజమైన తెలుగింపు.',
        exampleSentence: 'సాయంత్రం 5 గంటలకి సికింద్రాబాద్ రైలురేవు వద్ద కలుద్దాం.',
        submittedBy: 'విజ్ఞాన అన్వేషకుడు',
        createdAt: new Date().toISOString(),
        upvotes: 1, // Exactly 1 real upvote from the submitter
        downvotes: 0,
        voters: {},
        isVerified: false,
      },
    ],
    status: 'feed', // In Live Feed (needs 3 net upvotes to enter Hall of Fame)
  },
];

export default function PadaSampadaApp() {
  const isLoaded = useIsClient();

  // Full-stack state synced with backend API
  const [terms, setTerms] = useState<TechTerm[]>(FALLBACK_SEED);
  const [userId] = useState<string>(() => {
    if (typeof window === 'undefined') return 'user_guest';
    try {
      const stored = localStorage.getItem('padasampada_uid');
      if (stored) return stored;
      const newUid = `user_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
      localStorage.setItem('padasampada_uid', newUid);
      return newUid;
    } catch {
      return 'user_guest';
    }
  });
  const [activeTab, setActiveTab] = useState<'feed' | 'hallOfFame'>('feed');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals & Inline Inputs
  const [showAddEnglishModal, setShowAddEnglishModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);

  // Add English Term Form State
  const [newEnglishTerm, setNewEnglishTerm] = useState('');
  const [newEnglishDef, setNewEnglishDef] = useState('');
  const [newCategory, setNewCategory] = useState<TechCategory>('దైనందిన సాంకేతికత');
  const [newAuthor, setNewAuthor] = useState('');
  const [initialTelugu, setInitialTelugu] = useState('');
  const [initialMeaning, setInitialMeaning] = useState('');

  // Inline Telugu proposal inputs mapped by termId
  const [proposalInputs, setProposalInputs] = useState<
    Record<string, { word: string; meaning: string; author: string; open: boolean }>
  >({});

  // Show Toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Fetch from backend API on mount
  useEffect(() => {
    fetch('/api/terms')
      .then((res) => res.json())
      .then((data) => {
        if (data?.terms && Array.isArray(data.terms)) {
          setTerms(data.terms);
        }
      })
      .catch((err) => {
        console.log('Using local fallback state:', err);
      });
  }, []);

  // Upvote / Downvote (Calls Full-Stack Backend)
  const handleVote = async (termId: string, proposalId: string, voteType: 'up' | 'down') => {
    // Optimistic UI update
    setTerms((prev) =>
      prev.map((t) => {
        if (t.id !== termId) return t;
        const updatedProps = t.proposals.map((p) => {
          if (p.id !== proposalId) return p;
          const currentVote = p.voters[userId];
          let up = p.upvotes || 0;
          let down = p.downvotes || 0;
          const newVoters = { ...p.voters };

          if (currentVote === voteType) {
            delete newVoters[userId];
            if (voteType === 'up') up = Math.max(0, up - 1);
            if (voteType === 'down') down = Math.max(0, down - 1);
          } else {
            if (currentVote === 'up') up = Math.max(0, up - 1);
            if (currentVote === 'down') down = Math.max(0, down - 1);
            newVoters[userId] = voteType;
            if (voteType === 'up') up += 1;
            if (voteType === 'down') down += 1;
          }

          return { ...p, upvotes: up, downvotes: down, voters: newVoters };
        });
        return { ...t, proposals: updatedProps };
      })
    );

    try {
      const res = await fetch('/api/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ termId, proposalId, voteType, userId }),
      });
      const data = await res.json();
      if (data?.success && data.term) {
        setTerms((prev) => prev.map((t) => (t.id === termId ? data.term : t)));

        if (data.term.status === 'hallOfFame') {
          showToast(`🏆 3+ ఓట్లతో ఈ పదం "హాల్ ఆఫ్ ఫేమ్" లో స్థిరపడింది!`);
        }
      }
    } catch (err) {
      console.error('Vote sync error:', err);
    }
  };

  // Add a new Telugu proposal to an existing English Term
  const handleAddProposal = async (termId: string) => {
    const input = proposalInputs[termId];
    if (!input || !input.word.trim()) {
      alert('దయచేసి మీరు కనిపెట్టిన తెలుగు పదాన్ని నమోదు చేయండి.');
      return;
    }

    const payload = {
      termId,
      teluguWord: input.word.trim(),
      meaning: input.meaning.trim() || 'ఆంగ్ల భావనకు తగిన తెలుగు వ్యక్తీకరణ.',
      submittedBy: input.author.trim() || 'తెలుగు మిత్రుడు',
    };

    try {
      const res = await fetch('/api/proposals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data?.success && data.term) {
        setTerms((prev) => prev.map((t) => (t.id === termId ? data.term : t)));

        setProposalInputs((prev) => ({
          ...prev,
          [termId]: { word: '', meaning: '', author: '', open: false },
        }));

        if (data.term.status === 'feed') {
          showToast(`✨ నూతన తెలుగు పదం చేర్చబడింది! సముదాయ ఓటింగ్ కోసం ఇది "ప్రత్యక్ష ఫీడ్" కు మారింది.`);
        } else {
          showToast(`✨ నూతన తెలుగు పదం చేర్చబడింది!`);
        }
      }
    } catch (err) {
      console.error('Proposal add error:', err);
    }
  };

  // Add new English Term (Modal Submit)
  const handleCreateEnglishTerm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEnglishTerm.trim()) return;

    const payload = {
      englishTerm: newEnglishTerm.trim(),
      englishDefinition: newEnglishDef.trim(),
      category: newCategory,
      requestedBy: newAuthor.trim() || 'తెలుగు అన్వేషకుడు',
      initialTeluguWord: initialTelugu.trim(),
      initialMeaning: initialMeaning.trim(),
    };

    try {
      const res = await fetch('/api/terms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data?.success && data.term) {
        setTerms((prev) => [data.term, ...prev]);
        setShowAddEnglishModal(false);
        setNewEnglishTerm('');
        setNewEnglishDef('');
        setNewAuthor('');
        setInitialTelugu('');
        setInitialMeaning('');
        showToast(`✨ "${data.term.englishTerm}" విజయవంతంగా ప్రత్యక్ష ఫీడ్‌లో చేర్చబడింది!`);
      }
    } catch (err) {
      console.error('Create term error:', err);
    }
  };

  // Speech pronunciation
  const playWord = (word: string) => {
    if ('speechSynthesis' in window) {
      const u = new SpeechSynthesisUtterance(word);
      u.lang = 'te-IN';
      window.speechSynthesis.speak(u);
    }
  };

  // Filtered terms for active tab
  const displayedTerms = terms.filter((term) => {
    if (activeTab === 'hallOfFame' && term.status !== 'hallOfFame') return false;
    if (activeTab === 'feed' && term.status !== 'feed') return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const mEng = term.englishTerm.toLowerCase().includes(q) || term.englishDefinition.toLowerCase().includes(q);
      const mTe = term.proposals.some(
        (p) => p.teluguWord.toLowerCase().includes(q) || p.meaning.toLowerCase().includes(q)
      );
      if (!mEng && !mTe) return false;
    }
    return true;
  });

  const feedCount = terms.filter((t) => t.status === 'feed').length;
  const hallCount = terms.filter((t) => t.status === 'hallOfFame').length;

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FDF8F0] font-['AnekTelugu'] text-[#8B1E1E]">
        <BookOpen className="w-8 h-8 animate-bounce mx-auto mb-2 text-[#8B1E1E]" />
        <span>పద సంపద సిద్ధమవుతోంది...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDF8F0] text-[#2D2319] font-['AnekTelugu'] pb-20">
      {/* Top Traditional Andhra Rangoli / Muggu Border */}
      <div className="w-full h-3 bg-[#6E1515] border-b border-amber-300/40 relative overflow-hidden flex items-center justify-around">
        <div className="w-full h-full muggu-border-pattern opacity-40"></div>
      </div>

      {/* Centered Traditional-Modern Header with Sankranthi Motifs */}
      <header className="bg-gradient-to-b from-[#8B1E1E] to-[#751616] text-white px-4 sm:px-6 py-8 shadow-sm relative overflow-hidden">
        {/* Background Subtle Sankranthi Motifs (Watermark style) */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 opacity-15 pointer-events-none hidden md:flex items-center gap-3">
          <SankranthiSugarcane className="w-20 h-20 text-amber-300" />
          <SankranthiPot className="w-14 h-14 text-amber-200" />
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-15 pointer-events-none hidden md:flex items-center gap-3">
          <SankranthiKite className="w-16 h-16 text-amber-200" />
          <MugguMandala className="w-20 h-20 text-amber-300" />
        </div>

        {/* Centered Main Brand Section */}
        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center relative z-10 space-y-3">
          {/* Centered Top Motifs */}
          <div className="flex items-center justify-center gap-3">
            <SankranthiKite className="w-6 h-6 sm:w-7 sm:h-7 text-amber-300 shrink-0" />
            <MugguMandala className="w-7 h-7 sm:w-9 sm:h-9 text-amber-300 shrink-0 animate-pulse" />
            <SankranthiSugarcane className="w-6 h-6 sm:w-7 sm:h-7 text-amber-300 shrink-0" />
          </div>

          {/* Centered Title */}
          <div>
            <h1 className="text-[51px] font-normal font-['SiriVennela',serif] text-white tracking-wider drop-shadow-xs leading-tight">
              పద సంపద
            </h1>
            <p className="text-xs sm:text-sm text-amber-200/90 font-medium tracking-wide mt-1">
              కొత్త భావనలకు తెలుగు పదాల సృష్టి • Traditional & Modern Telugu Coined-Words
            </p>
          </div>

          {/* Centered Action Buttons Bar */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
            <button
              onClick={() => setShowAddEnglishModal(true)}
              className="px-5 py-2 bg-amber-400 hover:bg-amber-300 text-[#6E1515] font-bold text-xs sm:text-sm rounded-xl transition shadow-sm flex items-center gap-1.5 cursor-pointer transform hover:-translate-y-0.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>+ కొత్త ఆంగ్ల పదం</span>
            </button>

            <button
              onClick={() => setShowExportModal(true)}
              className="px-4 py-2 bg-[#5E1212] hover:bg-[#4E0E0E] text-amber-200 text-xs font-bold rounded-xl border border-amber-300/30 transition flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-amber-300" />
              <span>ఎక్స్‌పోర్ట్ (CSV/JSON)</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Simple Tab Switcher & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E3D4C0]">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setActiveTab('feed')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'feed'
                  ? 'bg-[#8B1E1E] text-white shadow-xs'
                  : 'bg-white text-stone-700 hover:bg-[#FAF5EC] border border-[#E3D4C0]'
              }`}
            >
              <SankranthiKite className="w-3.5 h-3.5 text-amber-400" />
              <span>ప్రత్యక్ష ఫీడ్ (Live Feed) — {feedCount}</span>
            </button>

            <button
              onClick={() => setActiveTab('hallOfFame')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'hallOfFame'
                  ? 'bg-[#8B1E1E] text-white shadow-xs'
                  : 'bg-white text-stone-700 hover:bg-[#FAF5EC] border border-[#E3D4C0]'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span>హాల్ ఆఫ్ ఫేమ్ (3+ ఓట్లతో స్థిరపడినవి) — {hallCount}</span>
            </button>
          </div>

          {/* Clean Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="పదాలను వెతకండి..."
              className="w-full sm:w-56 pl-8 pr-3 py-1.5 text-xs bg-white border border-[#D8C7B0] rounded-xl focus:outline-none focus:border-[#8B1E1E]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Clean Context Rule Tip with Sankranthi Muggu Accent */}
        <div className="p-3.5 bg-[#FAF4E8] rounded-xl border border-amber-300/60 text-xs text-[#523A1B] flex items-start gap-2.5 shadow-2xs">
          <MugguMandala className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong className="text-[#8B1E1E]">సంప్రదాయ నియమం:</strong> ఆంగ్ల పదం కంటే సంక్షిప్తంగా ఉండి, సముదాయం నుండి కనీసం <strong>3 నికర ఆమోద ఓట్లు</strong> పొందిన పదం ఆటోమేటిక్‌గా <strong>హాల్ ఆఫ్ ఫేమ్</strong> కి చేరుతుంది. హాల్ ఆఫ్ ఫేమ్ లో ఉన్న పదానికి ఎవరైనా నూతన ప్రత్యామ్నాయ పదాన్ని ప్రతిపాదిస్తే, అది వెంటనే <strong>ప్రత్యక్ష ఫీడ్‌కు</strong> మారుతుంది.
          </div>
        </div>

        {/* LIST OF TERMS */}
        {displayedTerms.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E3D4C0] p-10 text-center space-y-3 shadow-xs">
            <MugguMandala className="w-12 h-12 text-amber-500/50 mx-auto" />
            <p className="text-sm text-stone-600">
              {activeTab === 'hallOfFame'
                ? 'ఇంకా ఏ పదమూ 3 ఓట్లు సాధించి హాల్ ఆఫ్ ఫేమ్‌కి చేరలేదు. ప్రత్యక్ష ఫీడ్‌లో ఉన్న పదాలకు మీ ఆమోద ఓటు వేయండి!'
                : 'ఈ విభాగంలో పదాలు ఏవీ లేవు.'}
            </p>
            {activeTab === 'hallOfFame' && (
              <button
                onClick={() => setActiveTab('feed')}
                className="px-4 py-2 bg-[#8B1E1E] text-white text-xs font-bold rounded-xl cursor-pointer inline-flex items-center gap-1.5 shadow-xs"
              >
                <span>ప్రత్యక్ష ఫీడ్ చూడండి</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {displayedTerms.map((term) => {
              const inputState = proposalInputs[term.id] || { word: '', meaning: '', author: '', open: false };

              return (
                <div
                  key={term.id}
                  className="bg-white rounded-2xl border border-[#E3D4C0] p-5 sm:p-6 shadow-2xs hover:shadow-xs transition relative overflow-hidden"
                >
                  {/* Subtle Card Header Rangoli Accent */}
                  <div className="absolute top-0 right-0 w-16 h-16 opacity-5 pointer-events-none">
                    <MugguMandala className="w-full h-full text-[#8B1E1E]" />
                  </div>

                  {/* Top: English Term & Concept */}
                  <div className="pb-3 border-b border-stone-100 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-[#D97706] bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200/80">
                          {term.category}
                        </span>
                        {term.status === 'hallOfFame' && (
                          <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                            <Award className="w-3 h-3 text-emerald-600" />
                            హాల్ ఆఫ్ ఫేమ్ (స్థిరపడిన పదం)
                          </span>
                        )}
                      </div>

                      {/* Prominent English Term */}
                      <h2 className="text-2xl sm:text-3xl font-bold text-[#8B1E1E] mt-1.5 tracking-tight">
                        {term.englishTerm}
                      </h2>

                      {/* Brief English Meaning */}
                      {term.englishDefinition && (
                        <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                          {term.englishDefinition}
                        </p>
                      )}
                    </div>

                    {/* Add Proposal Toggle */}
                    <button
                      onClick={() =>
                        setProposalInputs((prev) => ({
                          ...prev,
                          [term.id]: {
                            ...inputState,
                            open: !inputState.open,
                          },
                        }))
                      }
                      className="text-xs font-bold text-[#8B1E1E] hover:text-[#701515] bg-[#FAF5EC] hover:bg-[#F3EAD9] border border-[#DECDB7] px-3.5 py-1.5 rounded-xl transition self-start cursor-pointer shadow-2xs"
                    >
                      {inputState.open ? 'రద్దు' : '+ నా తెలుగు పదం'}
                    </button>
                  </div>

                  {/* Inline Add Telugu Proposal Form */}
                  {inputState.open && (
                    <div className="my-4 p-4 bg-[#FAF5EC] rounded-xl border border-[#D97706]/40 space-y-3">
                      <div className="text-xs font-bold text-[#8B1E1E] flex items-center gap-1.5">
                        <MugguMandala className="w-3.5 h-3.5 text-[#D97706]" />
                        <span>&ldquo;{term.englishTerm}&rdquo; కోసం మీ సరికొత్త తెలుగు పదాన్ని ప్రతిపాదించండి:</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <input
                          type="text"
                          value={inputState.word}
                          onChange={(e) =>
                            setProposalInputs((prev) => ({
                              ...prev,
                              [term.id]: { ...inputState, word: e.target.value },
                            }))
                          }
                          placeholder="కనిపెట్టిన తెలుగు పదం..."
                          className="px-3 py-2 text-sm bg-white border border-[#D8C7B0] rounded-xl focus:outline-none focus:border-[#8B1E1E]"
                        />

                        <input
                          type="text"
                          value={inputState.meaning}
                          onChange={(e) =>
                            setProposalInputs((prev) => ({
                              ...prev,
                              [term.id]: { ...inputState, meaning: e.target.value },
                            }))
                          }
                          placeholder="ఎందుకు ఈ పదం సరిపోతుంది (అర్థం)..."
                          className="px-3 py-2 text-xs bg-white border border-[#D8C7B0] rounded-xl focus:outline-none focus:border-[#8B1E1E]"
                        />

                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={inputState.author}
                            onChange={(e) =>
                              setProposalInputs((prev) => ({
                                ...prev,
                                [term.id]: { ...inputState, author: e.target.value },
                              }))
                            }
                            placeholder="మీ పేరు..."
                            className="w-24 px-2.5 py-2 text-xs bg-white border border-[#D8C7B0] rounded-xl focus:outline-none focus:border-[#8B1E1E]"
                          />

                          <button
                            onClick={() => handleAddProposal(term.id)}
                            className="flex-1 px-3 py-2 bg-[#8B1E1E] text-white text-xs font-bold rounded-xl hover:bg-[#701515] transition cursor-pointer shadow-xs"
                          >
                            చేర్చు (+1 ఓటు)
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Proposed Telugu Words List */}
                  <div className="mt-4 space-y-3">
                    {term.proposals.length === 0 ? (
                      <p className="text-xs text-stone-500 italic py-2">
                        ఈ భావనకు ఇంకా ఎవరూ తెలుగు పదాన్ని ప్రతిపాదించలేదు. మీరే మొదటి పదాన్ని జోడించండి!
                      </p>
                    ) : (
                      term.proposals.map((prop) => {
                        const userVote = prop.voters ? prop.voters[userId] : undefined;
                        const net = (prop.upvotes || 0) - (prop.downvotes || 0);

                        return (
                          <div
                            key={prop.id}
                            className={`p-4 rounded-xl border transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                              prop.isVerified
                                ? 'bg-amber-50/90 border-amber-300 ring-1 ring-amber-300/40 shadow-2xs'
                                : 'bg-[#FCFAF6] border-[#E8DCD0]'
                            }`}
                          >
                            {/* Left: Telugu Word & Why / Meaning */}
                            <div className="flex-1 space-y-1.5">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="text-2xl sm:text-3xl text-[#8B1E1E] font-['SiriVennela',serif] leading-tight">
                                  {prop.teluguWord}
                                </h3>

                                {prop.pronunciation && (
                                  <span className="text-xs text-stone-500 italic">
                                    ({prop.pronunciation})
                                  </span>
                                )}

                                <button
                                  onClick={() => playWord(prop.teluguWord)}
                                  className="text-stone-400 hover:text-[#8B1E1E] p-1 cursor-pointer transition"
                                  title="ఉచ్చారణ వినండి"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>

                                {prop.isVerified && (
                                  <span className="text-[10px] bg-[#D97706] text-white px-2.5 py-0.5 rounded-full font-bold shadow-2xs">
                                    అధికారిక పదం
                                  </span>
                                )}
                              </div>

                              {/* Why / Meaning */}
                              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                                <strong className="text-stone-900">ఎందుకు / అర్థం:</strong> {prop.meaning}
                              </p>

                              {/* Example Sentence */}
                              {prop.exampleSentence && (
                                <p className="text-[11px] text-stone-600 bg-stone-100/80 px-2.5 py-0.5 rounded-md inline-block">
                                  <strong>ఉదాహరణ:</strong> &ldquo;{prop.exampleSentence}&rdquo;
                                </p>
                              )}

                              <div className="text-[10px] text-stone-400">
                                ప్రతిపాదించినవారు: <span className="text-stone-600 font-medium">{prop.submittedBy}</span>
                              </div>
                            </div>

                            {/* Right: Upvote / Downvote Buttons */}
                            <div className="flex items-center gap-1.5 self-start sm:self-center bg-white px-2.5 py-1.5 rounded-xl border border-stone-200 shadow-2xs">
                              <button
                                onClick={() => handleVote(term.id, prop.id, 'up')}
                                className={`px-2.5 py-1 text-xs font-bold rounded-lg flex items-center gap-1 transition cursor-pointer ${
                                  userVote === 'up'
                                    ? 'bg-emerald-600 text-white'
                                    : 'text-stone-700 hover:text-emerald-700 hover:bg-emerald-50'
                                }`}
                                title="ఈ పదం బాగుంది (+1)"
                              >
                                <ThumbsUp className="w-3.5 h-3.5" />
                                <span>{prop.upvotes || 0}</span>
                              </button>

                              <span className="text-xs font-bold text-stone-600 px-1.5">
                                {net}
                              </span>

                              <button
                                onClick={() => handleVote(term.id, prop.id, 'down')}
                                className={`px-2.5 py-1 text-xs font-bold rounded-lg flex items-center gap-1 transition cursor-pointer ${
                                  userVote === 'down'
                                    ? 'bg-rose-600 text-white'
                                    : 'text-stone-700 hover:text-rose-700 hover:bg-rose-50'
                                }`}
                                title="సరిపోలేదు (-1)"
                              >
                                <ThumbsDown className="w-3.5 h-3.5" />
                                <span>{prop.downvotes || 0}</span>
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Traditional Footer Decorative Divider */}
        <MugguDivider className="text-[#8B1E1E]/30 my-8" />
      </main>

      {/* MODAL: ADD NEW ENGLISH TECHNICAL TERM */}
      {showAddEnglishModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl border border-[#E3D4C0]">
            <div className="flex justify-between items-center pb-2 border-b border-stone-100">
              <div className="flex items-center gap-2">
                <MugguMandala className="w-5 h-5 text-[#8B1E1E]" />
                <h3 className="text-xl text-[#8B1E1E] font-bold">కొత్త ఆంగ్ల పదాన్ని చేర్చండి</h3>
              </div>
              <button
                onClick={() => setShowAddEnglishModal(false)}
                className="text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateEnglishTerm} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-stone-800 mb-1">
                  ఆంగ్ల పదం (English Term) *
                </label>
                <input
                  type="text"
                  required
                  value={newEnglishTerm}
                  onChange={(e) => setNewEnglishTerm(e.target.value)}
                  placeholder="ఉదా: Artificial Intelligence, Blockchain, Drone..."
                  className="w-full px-3.5 py-2 text-sm border border-[#D8C7B0] rounded-xl bg-stone-50 focus:bg-white focus:outline-none focus:border-[#8B1E1E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-800 mb-1">
                  ఆంగ్ల భావన వివరణ (English Meaning)
                </label>
                <textarea
                  rows={2}
                  value={newEnglishDef}
                  onChange={(e) => setNewEnglishDef(e.target.value)}
                  placeholder="ఈ ఆంగ్ల పదం అర్థం ఏమిటి..."
                  className="w-full px-3.5 py-2 text-xs border border-[#D8C7B0] rounded-xl bg-stone-50 focus:bg-white focus:outline-none focus:border-[#8B1E1E]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-stone-800 mb-1">వర్గం (Category)</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as TechCategory)}
                    className="w-full px-2.5 py-2 text-xs border border-[#D8C7B0] rounded-xl bg-stone-50 focus:bg-white"
                  >
                    <option value="దైనందిన సాంకేతికత">దైనందిన సాంకేతికత</option>
                    <option value="AI & మెషిన్ లెర్నింగ్">AI & మెషిన్ లెర్నింగ్</option>
                    <option value="సాఫ్ట్‌వేర్ & కంప్యూటింగ్">సాఫ్ట్‌వేర్ & కంప్యూటింగ్</option>
                    <option value="ఇంటర్నెట్ & సోషల్ మీడియా">ఇంటర్నెట్ & మీడియా</option>
                    <option value="సైబర్ సెక్యూరిటీ">సైబర్ సెక్యూరిటీ</option>
                    <option value="వ్యాపారం & ఫిన్‌టెక్">ఫిన్‌టెక్ & బిజినెస్</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-800 mb-1">మీ పేరు</label>
                  <input
                    type="text"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="మీ పేరు..."
                    className="w-full px-2.5 py-2 text-xs border border-[#D8C7B0] rounded-xl bg-stone-50 focus:bg-white"
                  />
                </div>
              </div>

              {/* Optional initial Telugu word */}
              <div className="p-3 bg-[#FAF5EC] rounded-xl border border-[#DFCDB7] space-y-2">
                <span className="text-xs font-bold text-[#8B1E1E] block">
                  తెలుగు పదం కూడా ఉందా? (ఐచ్ఛికం):
                </span>
                <input
                  type="text"
                  value={initialTelugu}
                  onChange={(e) => setInitialTelugu(e.target.value)}
                  placeholder="కనిపెట్టిన తెలుగు పదం..."
                  className="w-full px-3 py-1.5 text-xs border border-[#D8C7B0] rounded-lg bg-white"
                />
                <input
                  type="text"
                  value={initialMeaning}
                  onChange={(e) => setInitialMeaning(e.target.value)}
                  placeholder="ఎందుకు ఈ పదం సరిపోతుంది..."
                  className="w-full px-3 py-1.5 text-xs border border-[#D8C7B0] rounded-lg bg-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setShowAddEnglishModal(false)}
                  className="px-4 py-2 bg-stone-100 text-stone-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  రద్దు
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#8B1E1E] text-white text-xs font-bold rounded-xl hover:bg-[#701515] cursor-pointer shadow-xs"
                >
                  + చేర్చండి
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EXPORT DATA */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-xl border border-[#E3D4C0]">
            <div className="flex justify-between items-center pb-2 border-b border-stone-100">
              <h3 className="text-lg text-[#8B1E1E] font-bold">నిఘంటువు డేటా ఎక్స్‌పోర్ట్</h3>
              <button
                onClick={() => setShowExportModal(false)}
                className="text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              పద సంపదలోని అన్ని ఆంగ్ల మరియు ప్రతిపాదిత తెలుగు పదాలను CSV లేదా JSON ఫార్మాట్లలో డౌన్‌లోడ్ చేసుకోండి.
            </p>

            <div className="space-y-2.5 pt-1">
              <button
                onClick={() => {
                  exportTermsToCsv(terms);
                  setShowExportModal(false);
                }}
                className="w-full py-2.5 bg-[#FAF5EC] hover:bg-[#F3EAD9] text-[#8B1E1E] border border-[#DECDB7] rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition shadow-2xs"
              >
                <FileSpreadsheet className="w-4 h-4 text-[#D97706]" />
                <span>CSV డౌన్‌లోడ్ (Excel/Sheets)</span>
              </button>

              <button
                onClick={() => {
                  exportTermsToJson(terms);
                  setShowExportModal(false);
                }}
                className="w-full py-2.5 bg-[#8B1E1E] hover:bg-[#701515] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition shadow-xs"
              >
                <Download className="w-4 h-4 text-amber-300" />
                <span>JSON ఫైల్ డౌన్‌లోడ్</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-[#6E1515] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 z-50 text-xs sm:text-sm border border-amber-300/40">
          <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="ml-2 text-white/70 hover:text-white cursor-pointer">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
