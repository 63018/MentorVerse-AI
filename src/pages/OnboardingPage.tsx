import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Target,
  BookOpen,
  Brain,
  Rocket,
  Loader2,
  Compass,
  Award
} from 'lucide-react';
import { ApiService } from '../services/api';
import { StorageService } from '../services/storage';
import { PRESET_DREAMS } from '../services/presets';
import { SkillLevel, LearningReason, StudyTime, TargetDuration, DreamProfile } from '../types';

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const presetId = searchParams.get('preset');

  const [step, setStep] = useState(1);
  const [dream, setDream] = useState('');
  const [reason, setReason] = useState<LearningReason | string>('Career');
  const [skillLevel, setSkillLevel] = useState<SkillLevel>('Beginner');
  const [studyTime, setStudyTime] = useState<StudyTime>('1 Hour');
  const [targetDuration, setTargetDuration] = useState<TargetDuration>('3 Months');
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (presetId) {
      const preset = PRESET_DREAMS.find(p => p.id === presetId);
      if (preset) {
        setDream(preset.dream);
        setSkillLevel(preset.profile.skillLevel);
        setStudyTime(preset.profile.studyTime);
        setTargetDuration(preset.profile.targetDuration);
        setReason(preset.profile.reason);
      }
    }
  }, [presetId]);

  const presetDreamOptions = [
    'Become AI Engineer',
    'Become Film Director',
    'Become Data Scientist',
    'Become Astronaut',
    'Learn Ancient History',
    'Become Entrepreneur',
    'Master Music Production',
    'Learn Guitar',
    'Become Doctor',
    'Learn Rocket Science'
  ];

  const reasonOptions = [
    'Career Growth / Switch',
    'Personal Passion',
    'Exams & Academic Mastery',
    'Research & Publishing',
    'Intellectual Curiosity',
    'Personal Growth'
  ];

  const skillOptions: SkillLevel[] = ['Beginner', 'Intermediate', 'Advanced', 'No Idea'];
  const timeOptions: StudyTime[] = ['30 Minutes', '1 Hour', '2 Hours', 'Weekend Only'];
  const durationOptions: TargetDuration[] = ['1 Month', '3 Months', '6 Months', '1 Year', 'Flexible'];

  const handleNext = () => {
    if (step === 1 && !dream.trim()) {
      setErrorMsg('Please enter or select what you want to master.');
      return;
    }
    setErrorMsg('');
    if (step < 5) {
      setStep(s => s + 1);
    } else {
      handleCompleteOnboarding();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(s => s - 1);
    } else {
      navigate('/');
    }
  };

  const handleCompleteOnboarding = async () => {
    setIsGenerating(true);
    setErrorMsg('');

    try {
      // 1. Generate Roadmap with Gemini AI via ApiService
      const newRoadmap = await ApiService.generateRoadmap({
        dream,
        skillLevel,
        studyTime,
        targetDuration,
        reason
      });

      // 2. Save Profile & Roadmap in LocalStorage
      const newProfile: DreamProfile = {
        id: `profile-${Date.now()}`,
        dream,
        domain: newRoadmap.domain || 'General Domain',
        reason,
        skillLevel,
        studyTime,
        targetDuration,
        createdAt: new Date().toISOString(),
        dailyGoalMins: studyTime === '30 Minutes' ? 30 : studyTime === '2 Hours' ? 120 : 60,
        motivationalQuote: `"Every step towards mastering ${dream} rewires your potential."`
      };

      StorageService.saveProfile(newProfile);
      StorageService.saveRoadmap(newRoadmap);

      // 3. Redirect to Dashboard
      navigate('/dashboard');
    } catch (e: any) {
      console.error('Failed to create journey:', e);
      setErrorMsg('Failed to build roadmap. Re-trying with adaptive fallback.');
      setIsGenerating(false);
    }
  };

  return (
    <div id="onboarding-page-container" className="min-h-screen bg-[#050505] text-slate-100 flex flex-col justify-between p-4 sm:p-8 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/10 blur-[140px] pointer-events-none" />

      {/* Header */}
      <header className="max-w-3xl mx-auto w-full flex items-center justify-between py-4">
        <button
          id="onboarding-back-btn"
          onClick={handleBack}
          disabled={isGenerating}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-white text-xs font-medium transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === step
                  ? 'w-8 bg-indigo-500'
                  : i < step
                  ? 'w-4 bg-indigo-500/40'
                  : 'w-4 bg-white/10'
              }`}
            />
          ))}
        </div>
      </header>

      {/* Main Form Container */}
      <main className="max-w-2xl mx-auto w-full my-auto py-8">
        <AnimatePresence mode="wait">
          {/* STEP 1: DREAM */}
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center sm:text-left">
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Step 1 of 5</span>
                <h1 className="text-3xl sm:text-4xl font-light text-white mt-1">
                  What do you want to <span className="text-indigo-400 font-medium italic">master</span>?
                </h1>
                <p className="text-white/40 text-sm mt-2">
                  Dream big. MentorVerse AI can teach you ANYTHING.
                </p>
              </div>

              {/* Custom Input */}
              <div className="relative">
                <input
                  id="onboarding-dream-input"
                  type="text"
                  value={dream}
                  onChange={(e) => {
                    setDream(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="e.g. Become AI Engineer, Learn Film Directing, Master Guitar..."
                  className="w-full px-5 py-4 rounded-2xl bg-[#0d0d0d] border border-white/10 text-white placeholder-white/30 text-base focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-xl"
                  autoFocus
                />
              </div>

              {/* Suggested Preset Chips */}
              <div>
                <p className="text-xs font-medium text-white/40 mb-3">Or choose a popular dream:</p>
                <div className="flex flex-wrap gap-2">
                  {presetDreamOptions.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setDream(item);
                        if (errorMsg) setErrorMsg('');
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all ${
                        dream === item
                          ? 'bg-indigo-500/10 border-indigo-500/40 text-white font-semibold'
                          : 'bg-[#0d0d0d] border-white/5 text-white/70 hover:border-white/20'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 2: REASON */}
          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Step 2 of 5</span>
                <h1 className="text-3xl sm:text-4xl font-light text-white mt-1">
                  Why are you <span className="text-indigo-400 font-medium italic">learning this</span>?
                </h1>
                <p className="text-white/40 text-sm mt-2">
                  This helps your AI mentor tailor the tone, projects, and urgency.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {reasonOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setReason(opt)}
                    className={`p-4 rounded-2xl border text-left font-medium text-sm transition-all flex items-center justify-between ${
                      reason === opt
                        ? 'bg-indigo-500/10 border-indigo-500/40 text-white font-semibold shadow-lg shadow-indigo-500/10'
                        : 'bg-[#0d0d0d] border-white/5 text-white/70 hover:bg-white/5'
                    }`}
                  >
                    <span>{opt}</span>
                    {reason === opt && <CheckCircle2 className="w-5 h-5 text-indigo-400" />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 3: SKILL LEVEL */}
          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Step 3 of 5</span>
                <h1 className="text-3xl sm:text-4xl font-light text-white mt-1">
                  What is your <span className="text-indigo-400 font-medium italic">current skill level</span>?
                </h1>
                <p className="text-white/40 text-sm mt-2">
                  Be honest! Your AI mentor will adjust starting lessons accordingly.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {skillOptions.map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setSkillLevel(lvl)}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      skillLevel === lvl
                        ? 'bg-indigo-500/10 border-indigo-500/40 text-white font-semibold shadow-lg shadow-indigo-500/10'
                        : 'bg-[#0d0d0d] border-white/5 text-white/70 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-sm text-white">{lvl}</span>
                      {skillLevel === lvl && <CheckCircle2 className="w-4 h-4 text-indigo-400" />}
                    </div>
                    <p className="text-xs text-white/40">
                      {lvl === 'Beginner' && 'Starting from absolute zero.'}
                      {lvl === 'Intermediate' && 'Know core concepts, need depth.'}
                      {lvl === 'Advanced' && 'Seeking domain mastery & projects.'}
                      {lvl === 'No Idea' && 'Guide me from the ground up.'}
                    </p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 4: STUDY TIME */}
          {step === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Step 4 of 5</span>
                <h1 className="text-3xl sm:text-4xl font-light text-white mt-1">
                  How much time can you <span className="text-indigo-400 font-medium italic">commit daily</span>?
                </h1>
                <p className="text-white/40 text-sm mt-2">
                  Consistency builds mastery. Even 30 minutes a day yields huge results.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {timeOptions.map((t) => (
                  <button
                    key={t}
                    onClick={() => setStudyTime(t)}
                    className={`p-4 rounded-2xl border text-left font-medium text-sm transition-all flex items-center justify-between ${
                      studyTime === t
                        ? 'bg-indigo-500/10 border-indigo-500/40 text-white font-semibold shadow-lg shadow-indigo-500/10'
                        : 'bg-[#0d0d0d] border-white/5 text-white/70 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-indigo-400" />
                      <span>{t}</span>
                    </div>
                    {studyTime === t && <CheckCircle2 className="w-5 h-5 text-indigo-400" />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 5: TARGET DURATION */}
          {step === 5 && (
            <motion.div
              key="step-5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Step 5 of 5</span>
                <h1 className="text-3xl sm:text-4xl font-light text-white mt-1">
                  Target Completion <span className="text-indigo-400 font-medium italic">Timeline</span>
                </h1>
                <p className="text-white/40 text-sm mt-2">
                  When would you like to complete this master roadmap?
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {durationOptions.map((d) => (
                  <button
                    key={d}
                    onClick={() => setTargetDuration(d)}
                    className={`p-4 rounded-2xl border text-left font-medium text-sm transition-all flex items-center justify-between ${
                      targetDuration === d
                        ? 'bg-indigo-500/10 border-indigo-500/40 text-white font-semibold shadow-lg shadow-indigo-500/10'
                        : 'bg-[#0d0d0d] border-white/5 text-white/70 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Target className="w-4 h-4 text-indigo-400" />
                      <span>{d}</span>
                    </div>
                    {targetDuration === d && <CheckCircle2 className="w-5 h-5 text-indigo-400" />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error message display */}
        {errorMsg && (
          <p className="text-xs text-rose-400 font-medium text-center mt-4">
            {errorMsg}
          </p>
        )}

        {/* Action Button */}
        <div className="mt-8 flex justify-end">
          <button
            id="onboarding-next-btn"
            onClick={handleNext}
            disabled={isGenerating}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-sm shadow-xl shadow-indigo-500/30 transition-all flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-white" />
                <span>Generating AI Master Roadmap...</span>
              </>
            ) : (
              <>
                <span>{step === 5 ? 'Build My Journey' : 'Continue'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-3xl mx-auto w-full text-center py-4 text-xs text-white/30">
        MentorVerse AI • Personalized Journey Generator
      </footer>
    </div>
  );
};
