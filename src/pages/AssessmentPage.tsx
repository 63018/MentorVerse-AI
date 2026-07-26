import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import {
  BookOpenCheck,
  CheckCircle2,
  XCircle,
  Award,
  Sparkles,
  ArrowRight,
  BarChart3,
  Brain,
  AlertTriangle,
  RotateCcw,
  Check
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { MobileNav } from '../components/MobileNav';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { ErrorState } from '../components/ErrorState';
import { ApiService } from '../services/api';
import { StorageService } from '../services/storage';
import { QuizQuestion, AssessmentResult, UserProgress } from '../types';

export const AssessmentPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const titleParam = searchParams.get('title') || 'Foundational Principles';
  const nodeId = searchParams.get('nodeId') || '';

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [progress, setProgress] = useState<UserProgress>(StorageService.getProgress());

  const profile = StorageService.getProfile();

  const fetchQuiz = async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const data = await ApiService.generateQuiz({
        dream: profile?.dream || 'Mastery',
        lessonTitle: titleParam,
        level: profile?.skillLevel || 'Beginner'
      });
      setQuestions(data);
    } catch (e) {
      console.error('Failed to load quiz:', e);
      setErrorMsg('Failed to generate quiz questions. Re-trying...');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQuiz();
  }, [titleParam]);

  const handleOptionSelect = (qId: string, option: string) => {
    setUserAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const handleSubmitQuiz = async () => {
    setIsSubmitting(true);
    try {
      const res = await ApiService.evaluateAnswer({
        dream: profile?.dream || 'Mastery',
        lessonTitle: titleParam,
        userAnswers,
        questionContext: questions
      });

      setResult(res);

      // Trigger Confetti Celebration for great results
      if (res.scorePercent >= 70) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      // Update LocalStorage progress
      if (nodeId) {
        const { progress: updatedProgress } = StorageService.completeLessonNode(nodeId);
        setProgress(updatedProgress);
      } else {
        const updated = StorageService.addXP(100);
        setProgress(updated);
      }
    } catch (e) {
      console.error('Failed to evaluate quiz:', e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="assessment-page" className="min-h-screen bg-[#050505] text-slate-100 pb-24 md:pb-12">
      <Navbar progress={progress} />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Header Title */}
        <div className="border-b border-white/5 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
            <BookOpenCheck className="w-3.5 h-3.5" />
            <span>Diagnostic Assessment</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-light text-white">
            {titleParam} <span className="text-indigo-400 font-medium italic">Quiz</span>
          </h1>
          <p className="text-white/40 text-xs sm:text-sm mt-1">
            Test your technical understanding, accuracy, and practical reasoning.
          </p>
        </div>

        {/* Content View */}
        {isLoading ? (
          <div className="p-8 rounded-3xl bg-[#0a0a0a] border border-white/5">
            <SkeletonLoader lines={5} />
          </div>
        ) : errorMsg ? (
          <ErrorState message={errorMsg} onRetry={fetchQuiz} />
        ) : !result ? (
          /* QUIZ QUESTIONS FORM */
          <div className="space-y-6">
            {questions.map((q, idx) => (
              <div
                key={q.id}
                className="p-6 sm:p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-xl space-y-4"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-400">
                  <span>Question {idx + 1} of {questions.length}</span>
                </div>

                <h3 className="font-bold text-base sm:text-lg text-white">
                  {q.question}
                </h3>

                {/* Options */}
                {q.options && q.options.length > 0 ? (
                  <div className="space-y-2.5 pt-2">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = userAnswers[q.id] === opt;
                      return (
                        <button
                          key={oIdx}
                          onClick={() => handleOptionSelect(q.id, opt)}
                          className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm font-medium transition-all flex items-center justify-between ${
                            isSelected
                              ? 'bg-indigo-500/10 border-indigo-500/50 text-white shadow-lg shadow-indigo-500/20'
                              : 'bg-[#0d0d0d] border-white/5 hover:bg-white/5 text-white/80'
                          }`}
                        >
                          <span>{opt}</span>
                          {isSelected && <Check className="w-4 h-4 text-indigo-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <textarea
                    value={userAnswers[q.id] || ''}
                    onChange={e => handleOptionSelect(q.id, e.target.value)}
                    placeholder="Type your explanation or scenario solution here..."
                    className="w-full p-4 rounded-2xl bg-[#0d0d0d] border border-white/10 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-indigo-500/50 h-28"
                  />
                )}
              </div>
            ))}

            {/* Submit Quiz CTA */}
            <div className="pt-4 flex justify-end">
              <button
                id="assessment-submit-quiz-btn"
                onClick={handleSubmitQuiz}
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>Evaluating Answers with AI Diagnostic...</span>
                ) : (
                  <>
                    <span>Submit & Get AI Diagnosis</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          /* DIAGNOSTIC RESULTS REPORT */
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Overall Score Circle Card */}
            <div className="p-8 rounded-3xl bg-[#0a0a0a] text-white border border-indigo-500/20 text-center space-y-4 shadow-2xl relative overflow-hidden">
              <div className="w-28 h-28 rounded-full border-4 border-indigo-500 flex flex-col items-center justify-center mx-auto bg-[#050505] shadow-lg shadow-indigo-500/20">
                <span className="text-3xl font-extrabold text-indigo-400">{result.scorePercent}%</span>
                <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Score</span>
              </div>

              <div className="max-w-md mx-auto">
                <h3 className="font-bold text-xl text-white">Diagnostic Report</h3>
                <p className="text-xs text-white/60 mt-1 italic">
                  "{result.motivation}"
                </p>
              </div>
            </div>

            {/* 4 Diagnostic Skill Dials */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Technical', val: result.breakdown.technical },
                { label: 'Communication', val: result.breakdown.communication },
                { label: 'Accuracy', val: result.breakdown.accuracy },
                { label: 'Critical Thinking', val: result.breakdown.criticalThinking },
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-[#0a0a0a] border border-white/5 text-center space-y-1">
                  <span className="text-xs text-white/40 font-medium block">{item.label}</span>
                  <span className="text-lg font-bold text-indigo-400">{item.val}%</span>
                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mt-2">
                    <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${item.val}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Strengths & Weaknesses Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 space-y-3">
                <h4 className="font-bold text-sm text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Key Strengths Identified</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-white/80">
                  {result.strengths.map((str, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-emerald-400">•</span>
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-3xl bg-amber-500/10 border border-amber-500/20 space-y-3">
                <h4 className="font-bold text-sm text-amber-300 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>Knowledge Gaps & Review</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-white/80">
                  {result.knowledgeGaps.map((gap, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-amber-400">•</span>
                      <span>{gap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => {
                  setResult(null);
                  fetchQuiz();
                }}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-sm transition-all flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Quiz</span>
              </button>

              <button
                onClick={() => navigate('/roadmap')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 transition-all flex items-center justify-center gap-2"
              >
                <span>Continue Learning Roadmap</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>

      <MobileNav />
    </div>
  );
};
