import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Flame,
  Target,
  Clock,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Compass,
  Sparkles,
  BarChart3,
  Calendar,
  Lock
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { MobileNav } from '../components/MobileNav';
import { StorageService } from '../services/storage';
import { UserProgress, Roadmap, DreamProfile } from '../types';

export const ProgressPage: React.FC = () => {
  const [progress, setProgress] = useState<UserProgress>(StorageService.getProgress());
  const [roadmap, setRoadmap] = useState<Roadmap | null>(StorageService.getRoadmap());
  const [profile, setProfile] = useState<DreamProfile | null>(StorageService.getProfile());

  let totalNodes = 0;
  let completedNodes = 0;

  if (roadmap) {
    for (const phase of roadmap.phases) {
      for (const node of phase.nodes) {
        totalNodes++;
        if (node.status === 'completed') completedNodes++;
      }
    }
  }

  const completionPercent = totalNodes > 0 ? Math.round((completedNodes / totalNodes) * 100) : 0;

  return (
    <div id="progress-page" className="min-h-screen bg-[#050505] text-slate-100 pb-24 md:pb-12">
      <Navbar progress={progress} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Header */}
        <div className="border-b border-white/5 pb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
            <Award className="w-3.5 h-3.5" />
            <span>Learning Analytics & Growth</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-light text-white">
            Progress & <span className="text-indigo-400 font-medium italic">Mastery Center</span>
          </h1>
          <p className="text-white/40 text-xs sm:text-sm mt-1">
            Tracking your consistency, knowledge distribution, and unlocked achievements for <strong className="text-white font-medium">{profile?.dream}</strong>.
          </p>
        </div>

        {/* Top 4 Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-[#0a0a0a] border border-white/5 shadow-xl space-y-1">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-widest">
              <Flame className="w-4 h-4 fill-amber-400" />
              <span>Active Streak</span>
            </div>
            <span className="text-2xl font-extrabold text-white block">
              {progress.streakDays} Days
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-[#0a0a0a] border border-white/5 shadow-xl space-y-1">
            <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-widest">
              <Award className="w-4 h-4" />
              <span>Level & XP</span>
            </div>
            <span className="text-2xl font-extrabold text-white block">
              Lvl {progress.level} ({progress.xp} XP)
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-[#0a0a0a] border border-white/5 shadow-xl space-y-1">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-widest">
              <Target className="w-4 h-4" />
              <span>Roadmap</span>
            </div>
            <span className="text-2xl font-extrabold text-white block">
              {completionPercent}% Done
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-[#0a0a0a] border border-white/5 shadow-xl space-y-1">
            <div className="flex items-center gap-2 text-purple-400 font-bold text-xs uppercase tracking-widest">
              <Clock className="w-4 h-4" />
              <span>Time Invested</span>
            </div>
            <span className="text-2xl font-extrabold text-white block">
              {Math.round(progress.timeInvestedMinutes / 60 * 10) / 10} Hours
            </span>
          </div>
        </div>

        {/* Knowledge Gap Detector Grid */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div>
              <h2 className="font-bold text-lg text-white">
                Knowledge Matrix & Diagnostics
              </h2>
              <p className="text-xs text-white/40">
                Green = Mastered • Yellow = Improving • Red = Knowledge Gap / Review
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
              Live Map
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {Object.entries(progress.knowledgeMap).map(([topic, status]) => {
              const isMastered = status === 'mastered';
              const isImproving = status === 'improving';

              return (
                <div
                  key={topic}
                  className={`p-4 rounded-2xl border flex items-center justify-between ${
                    isMastered
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
                      : isImproving
                      ? 'bg-amber-500/10 border-amber-500/20 text-amber-300'
                      : 'bg-rose-500/10 border-rose-500/20 text-rose-300'
                  }`}
                >
                  <span className="font-medium text-xs sm:text-sm">{topic}</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-black/40 border border-white/10">
                    {status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Unlocked Badges Gallery */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-2xl space-y-6">
          <div className="border-b border-white/5 pb-4">
            <h2 className="font-bold text-lg text-white">
              Unlocked Achievements & Badges
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {progress.badges.map((badge) => (
              <div
                key={badge.id}
                className="p-5 rounded-2xl bg-[#0d0d0d] border border-white/10 space-y-2"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/20">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-white">
                  {badge.name}
                </h4>
                <p className="text-xs text-white/50 leading-relaxed">
                  {badge.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  );
};
