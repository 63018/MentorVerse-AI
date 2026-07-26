import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Sparkles,
  Play,
  Bot,
  BookOpenCheck,
  FolderGit2,
  BookOpen,
  ArrowRight,
  Target,
  Flame,
  Award,
  Clock,
  Compass,
  CheckCircle2,
  BarChart3
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { MobileNav } from '../components/MobileNav';
import { KnowledgeGapCard } from '../components/KnowledgeGapCard';
import { StorageService } from '../services/storage';
import { DreamProfile, Roadmap, UserProgress, RoadmapNode } from '../types';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<DreamProfile | null>(null);
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [progress, setProgress] = useState<UserProgress>(StorageService.getProgress());
  const [customDreamInput, setCustomDreamInput] = useState('');

  useEffect(() => {
    const prof = StorageService.getProfile();
    const rd = StorageService.getRoadmap();
    setProfile(prof);
    setRoadmap(rd);
  }, []);

  const handleDreamEvolve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customDreamInput.trim()) return;
    const currentProf = StorageService.getProfile();
    StorageService.saveProfile({
      id: currentProf?.id || `profile-${Date.now()}`,
      dream: customDreamInput.trim(),
      domain: currentProf?.domain || 'General Domain',
      reason: currentProf?.reason || 'Career',
      skillLevel: currentProf?.skillLevel || 'Beginner',
      studyTime: currentProf?.studyTime || '1 Hour',
      targetDuration: currentProf?.targetDuration || '3 Months',
      createdAt: currentProf?.createdAt || new Date().toISOString(),
      dailyGoalMins: currentProf?.dailyGoalMins || 60,
      motivationalQuote: 'The best way to predict the future is to create it.'
    });
    const updatedProf = StorageService.getProfile();
    const updatedRd = StorageService.getRoadmap();
    setProfile(updatedProf);
    setRoadmap(updatedRd);
    setCustomDreamInput('');
  };

  if (!profile || !roadmap) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center">
        <Sparkles className="w-8 h-8 text-indigo-400 animate-spin" />
      </div>
    );
  }

  // Find the active node
  let activeNode: RoadmapNode | null = null;
  let activePhaseTitle = 'Current Phase';
  let totalNodesCount = 0;
  let completedNodesCount = 0;

  for (const phase of roadmap.phases) {
    for (const node of phase.nodes) {
      totalNodesCount++;
      if (node.status === 'completed') completedNodesCount++;
      if (node.status === 'current' && !activeNode) {
        activeNode = node;
        activePhaseTitle = phase.title;
      }
    }
  }

  // Fallback if all nodes are completed or none explicitly set
  if (!activeNode && roadmap.phases[0]?.nodes[0]) {
    activeNode = roadmap.phases[0].nodes[0];
    activePhaseTitle = roadmap.phases[0].title;
  }

  const completionPercent = totalNodesCount > 0 ? Math.round((completedNodesCount / totalNodesCount) * 100) : 0;

  return (
    <div id="dashboard-page-container" className="min-h-screen bg-[#050505] text-slate-100 pb-24 md:pb-12">
      <Navbar progress={progress} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        {/* Header Hero Workspace Grid matching Sophisticated Dark design */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Dream Input & Stats */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl font-light leading-tight text-white">
                What do you want to <span className="text-indigo-400 font-medium italic">master</span> today?
              </h1>
              <p className="text-white/40 text-base sm:text-lg leading-relaxed">
                Your AI Mentor is ready to craft your next learning phase.
              </p>
            </div>

            {/* Quick Dream Input Form */}
            <form onSubmit={handleDreamEvolve} className="relative">
              <input
                type="text"
                value={customDreamInput}
                onChange={(e) => setCustomDreamInput(e.target.value)}
                placeholder={`Current: ${profile.dream}`}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 sm:py-5 pl-5 pr-32 text-base sm:text-lg text-white focus:outline-none focus:border-indigo-500/50 transition-all placeholder:text-white/30 shadow-2xl"
              />
              <button
                type="submit"
                className="absolute right-2.5 top-2.5 sm:top-3 bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold py-2.5 px-5 rounded-xl transition-all shadow-lg shadow-indigo-500/30"
              >
                Evolve
              </button>
            </form>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-5 rounded-3xl border border-white/10 backdrop-blur-sm">
                <p className="text-xs text-white/30 uppercase tracking-widest font-bold mb-1">Focus Time</p>
                <h3 className="text-2xl font-semibold text-white">{progress.streakDays * 24} hrs</h3>
                <p className="text-xs text-emerald-400 mt-2 font-medium">+12% this week</p>
              </div>
              <div className="bg-white/5 p-5 rounded-3xl border border-white/10 backdrop-blur-sm">
                <p className="text-xs text-white/30 uppercase tracking-widest font-bold mb-1">Level Score</p>
                <h3 className="text-2xl font-semibold text-white">Level {progress.level}</h3>
                <p className="text-xs text-indigo-400 mt-2 font-medium">{progress.xp} Total XP</p>
              </div>
            </div>

            {/* Inspirational Quote Card */}
            <div className="bg-gradient-to-br from-indigo-500/10 to-transparent p-6 rounded-3xl border border-indigo-500/20 space-y-2">
              <p className="text-sm italic text-indigo-200/70 leading-relaxed">
                "{profile.motivationalQuote || 'The screen is a magic medium for creation and infinite potential.'}"
              </p>
              <p className="text-xs text-indigo-400 font-bold uppercase tracking-widest">— Your AI Mentor</p>
            </div>
          </div>

          {/* Right: Active Mission & Roadmap Overview */}
          <div className="lg:col-span-7 bg-[#0a0a0a] rounded-[32px] sm:rounded-[40px] border border-white/5 overflow-hidden flex flex-col relative shadow-inner shadow-white/5">
            <div className="p-6 sm:p-8 flex justify-between items-center bg-[#0d0d0d] border-b border-white/5">
              <div>
                <h2 className="text-xl font-semibold text-white">Your Active Roadmap</h2>
                <p className="text-xs text-white/40 tracking-wider uppercase mt-1">Path: {profile.dream}</p>
              </div>
              <div className="bg-white/5 px-4 py-2 rounded-full border border-white/10">
                <span className="text-sm font-medium text-white/70 italic">{completionPercent}% Completed</span>
              </div>
            </div>

            {/* Active Mission Card inside Right Container */}
            <div className="p-6 sm:p-8 space-y-6 flex-1 bg-[#0a0a0a]">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/40 animate-pulse">
                    <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">Current Objective</h3>
                    <p className="text-xs text-indigo-400 font-medium">{activePhaseTitle}</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full uppercase tracking-wider">
                  ACTIVE
                </span>
              </div>

              {activeNode ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white">
                      {activeNode.title}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {activeNode.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-white/40 pt-2">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-indigo-400" />
                      <span>Est. {activeNode.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <BarChart3 className="w-4 h-4 text-purple-400" />
                      <span>Difficulty: {activeNode.difficulty}</span>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      id="dashboard-start-lesson-btn"
                      onClick={() => navigate(`/lesson?nodeId=${activeNode?.id}`)}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-tight hover:bg-white/90 transition-all flex items-center justify-center gap-2"
                    >
                      <span>Continue Lesson</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      id="dashboard-ask-mentor-btn"
                      onClick={() => navigate(`/mentor?topic=${encodeURIComponent(activeNode?.title || '')}`)}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 text-white/80 font-bold text-xs border border-white/10 hover:bg-white/10 uppercase tracking-tight transition-all flex items-center justify-center gap-2"
                    >
                      <Bot className="w-4 h-4 text-indigo-400" />
                      <span>Ask AI Mentor</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center text-white/40">
                  All lessons in this roadmap completed!
                </div>
              )}
            </div>

            {/* Quick Micro Bar */}
            <div className="p-4 bg-[#0d0d0d] border-t border-white/5 flex gap-3 justify-center">
              <span className="text-[11px] text-white/30 uppercase tracking-[0.2em] w-full text-center">
                AI Mentor adaptive mode active • Deep Analysis Ready
              </span>
            </div>
          </div>
        </div>

        {/* Knowledge Status & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Knowledge Status */}
          <div className="lg:col-span-5 bg-[#0a0a0a] p-6 sm:p-8 rounded-3xl border border-white/5 space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <h3 className="font-bold text-base text-white">
                Knowledge Status
              </h3>
              <button
                onClick={() => navigate('/progress')}
                className="text-xs text-indigo-400 font-semibold hover:underline"
              >
                Full Analytics
              </button>
            </div>

            <div className="space-y-3">
              {Object.entries(progress.knowledgeMap).slice(0, 4).map(([topic, status]) => (
                <KnowledgeGapCard
                  key={topic}
                  topic={topic}
                  status={status}
                  onClick={() => navigate(`/mentor?topic=${encodeURIComponent(topic)}`)}
                />
              ))}
            </div>
          </div>

          {/* Quick Actions Grid */}
          <div className="lg:col-span-7 bg-[#0a0a0a] p-6 sm:p-8 rounded-3xl border border-white/5 space-y-4">
            <h3 className="font-bold text-base text-white border-b border-white/5 pb-3">
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'View Roadmap', path: '/roadmap', icon: BookOpen, desc: 'Vertical journey' },
                { label: 'AI Mentor Workspace', path: '/mentor', icon: Bot, desc: 'Real-time guidance' },
                { label: 'Take Assessment', path: '/assessment', icon: BookOpenCheck, desc: 'Diagnostic scoring' },
                { label: 'Practical Projects', path: '/projects', icon: FolderGit2, desc: 'Portfolio challenges' },
              ].map((action, i) => {
                const Icon = action.icon;
                return (
                  <div
                    key={i}
                    onClick={() => navigate(action.path)}
                    className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/40 hover:bg-white/10 transition-all duration-300 cursor-pointer group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-3 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-semibold text-sm text-white group-hover:text-indigo-400 transition-colors">
                      {action.label}
                    </h4>
                    <p className="text-xs text-white/40 mt-1">
                      {action.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  );
};
