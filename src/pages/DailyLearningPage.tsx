import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  BookOpen,
  Sparkles,
  Lightbulb,
  Brain,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  Bot,
  RefreshCw,
  Eye,
  Layers,
  Clock,
  BookOpenCheck
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { MobileNav } from '../components/MobileNav';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { ErrorState } from '../components/ErrorState';
import { ApiService } from '../services/api';
import { StorageService } from '../services/storage';
import { LessonDetail, UserProgress, Roadmap } from '../types';

export const DailyLearningPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const nodeId = searchParams.get('nodeId');

  const [lesson, setLesson] = useState<LessonDetail | null>(null);
  const [style, setStyle] = useState<'standard' | 'simple' | 'analogy' | 'like_im_10' | 'visual' | 'deep_dive'>('standard');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [progress, setProgress] = useState<UserProgress>(StorageService.getProgress());

  const roadmap = StorageService.getRoadmap();
  const profile = StorageService.getProfile();

  // Determine current node title
  let nodeTitle = 'Core Concepts & Principles';
  let phaseTitle = 'Active Phase';

  if (roadmap) {
    for (const phase of roadmap.phases) {
      for (const node of phase.nodes) {
        if (node.id === nodeId || node.status === 'current') {
          nodeTitle = node.title;
          phaseTitle = phase.title;
          break;
        }
      }
    }
  }

  const fetchLesson = async (explanationStyle = style) => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const data = await ApiService.generateLesson({
        dream: profile?.dream || 'Mastery Goal',
        phaseTitle,
        lessonTitle: nodeTitle,
        level: profile?.skillLevel || 'Beginner',
        style: explanationStyle
      });
      setLesson(data);
    } catch (e: any) {
      console.error('Failed to load lesson:', e);
      setErrorMsg("We couldn't generate this lesson right now. Re-trying...");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLesson(style);
  }, [nodeId]);

  const handleStyleChange = (newStyle: typeof style) => {
    setStyle(newStyle);
    fetchLesson(newStyle);
  };

  const styleOptions = [
    { id: 'standard', label: 'Standard' },
    { id: 'simple', label: 'Simple' },
    { id: 'analogy', label: 'Real Analogy' },
    { id: 'like_im_10', label: 'Like I\'m 10' },
    { id: 'visual', label: 'Visual Imagination' },
    { id: 'deep_dive', label: 'Deep Technical Dive' },
  ];

  return (
    <div id="daily-learning-page" className="min-h-screen bg-[#050505] text-slate-100 pb-24 md:pb-12">
      <Navbar progress={progress} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Header Breadcrumb */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
          <div>
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
              {phaseTitle}
            </span>
            <h1 className="text-2xl sm:text-3xl font-light text-white mt-2">
              {nodeTitle}
            </h1>
          </div>

          {/* Explanation Style Switcher */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#0a0a0a] p-1.5 rounded-2xl border border-white/5 shadow-inner">
            {styleOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleStyleChange(opt.id as any)}
                disabled={isLoading}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  style === opt.id
                    ? 'bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-500/30'
                    : 'text-white/50 hover:bg-white/5 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content State */}
        {isLoading ? (
          <div className="p-8 rounded-3xl bg-[#0a0a0a] border border-white/5">
            <SkeletonLoader lines={6} />
          </div>
        ) : errorMsg ? (
          <ErrorState message={errorMsg} onRetry={() => fetchLesson(style)} />
        ) : lesson ? (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Visual Analogy Banner */}
            {lesson.visualAnalogy && (
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0a0a0a] border border-indigo-500/20 space-y-2 relative overflow-hidden shadow-2xl">
                <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-widest">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  <span>Visual Mental Model</span>
                </div>
                <p className="text-white/80 text-sm sm:text-base leading-relaxed italic">
                  "{lesson.visualAnalogy}"
                </p>
              </div>
            )}

            {/* Core Concepts Grid */}
            <div className="space-y-6">
              <h2 className="text-xl font-light text-white">
                Core Concepts & <span className="text-indigo-400 font-medium italic">Breakdown</span>
              </h2>

              <div className="space-y-4">
                {lesson.concepts.map((concept, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-xl space-y-4"
                  >
                    <h3 className="font-bold text-lg text-white flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs flex items-center justify-center font-bold">
                        {idx + 1}
                      </span>
                      <span>{concept.title}</span>
                    </h3>

                    <p className="text-white/70 text-sm leading-relaxed">
                      {concept.explanation}
                    </p>

                    {/* Example Block */}
                    {concept.example && (
                      <div className="p-4 rounded-2xl bg-[#0d0d0d] text-white/90 text-xs font-mono border border-white/10 overflow-x-auto">
                        <span className="text-indigo-400 font-sans text-[10px] uppercase font-bold tracking-wider block mb-1">
                          Interactive Example / Scenario
                        </span>
                        <pre className="whitespace-pre-wrap">{concept.example}</pre>
                      </div>
                    )}

                    {/* Pitfall */}
                    {concept.pitfall && (
                      <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300">
                        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span><strong>Pitfall:</strong> {concept.pitfall}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Memory Trick */}
            {lesson.memoryTrick && (
              <div className="p-6 rounded-3xl bg-indigo-500/10 border border-indigo-500/20 space-y-1">
                <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-widest">
                  <Brain className="w-4 h-4" />
                  <span>Memory Mnemonic Trick</span>
                </div>
                <p className="text-white font-medium text-sm">
                  {lesson.memoryTrick}
                </p>
              </div>
            )}

            {/* Practice Question Card */}
            {lesson.practiceQuestion && (
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-2xl space-y-4">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <HelpCircle className="w-5 h-5" />
                  <span>Quick Reflection Challenge</span>
                </div>

                <p className="text-white font-medium text-base">
                  {lesson.practiceQuestion.question}
                </p>

                <p className="text-xs text-white/40 italic">
                  Hint: {lesson.practiceQuestion.hint}
                </p>

                <div>
                  {!showAnswer ? (
                    <button
                      id="practice-show-answer-btn"
                      onClick={() => setShowAnswer(true)}
                      className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-all flex items-center gap-2"
                    >
                      <Eye className="w-4 h-4 text-indigo-400" />
                      <span>Reveal Sample Explanation</span>
                    </button>
                  ) : (
                    <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 font-medium animate-in fade-in">
                      {lesson.practiceQuestion.sampleAnswer}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Bottom Actions */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                id="lesson-ask-mentor-btn"
                onClick={() => navigate(`/mentor?topic=${encodeURIComponent(nodeTitle)}`)}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-sm transition-all flex items-center justify-center gap-2"
              >
                <Bot className="w-4 h-4 text-indigo-400" />
                <span>Discuss with AI Mentor</span>
              </button>

              <button
                id="lesson-take-assessment-btn"
                onClick={() => navigate(`/assessment?nodeId=${nodeId || ''}&title=${encodeURIComponent(nodeTitle)}`)}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 transition-all flex items-center justify-center gap-2 group"
              >
                <BookOpenCheck className="w-5 h-5" />
                <span>Take Assessment Quiz</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ) : null}
      </main>

      <MobileNav />
    </div>
  );
};
