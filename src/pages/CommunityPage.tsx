import React from 'react';
import { motion } from 'motion/react';
import {
  Users,
  Sparkles,
  Trophy,
  MessageSquare,
  Globe,
  Rocket
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { MobileNav } from '../components/MobileNav';
import { StorageService } from '../services/storage';

export const CommunityPage: React.FC = () => {
  const progress = StorageService.getProgress();

  return (
    <div id="community-page" className="min-h-screen bg-[#050505] text-slate-100 pb-24 md:pb-12">
      <Navbar progress={progress} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        <div className="text-center space-y-3 py-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
            <Users className="w-3.5 h-3.5" />
            <span>MentorVerse Global Network</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-light text-white">
            AI Study Groups & <span className="text-indigo-400 font-medium italic">Peer Circles</span>
          </h1>
          <p className="text-white/40 text-sm max-w-xl mx-auto">
            Connect with thousands of learners mastering similar dreams across the world.
          </p>
        </div>

        {/* Vision Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-2xl space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Trophy className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-white">
              Global Mastery Leaderboard
            </h3>
            <p className="text-xs text-white/50 leading-relaxed">
              Earn XP, build multi-week streaks, and benchmark your progress alongside learners worldwide.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-2xl space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-white">
              AI-Moderated Study Guilds
            </h3>
            <p className="text-xs text-white/50 leading-relaxed">
              Join focused cohort channels where AI mentors facilitate group debates and peer project code reviews.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-2xl space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-white">
              Mentor Marketplace
            </h3>
            <p className="text-xs text-white/50 leading-relaxed">
              Book 1-on-1 sessions with human industry leaders to validate your portfolio capstone projects.
            </p>
          </div>
        </div>

        {/* Coming Soon Card */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#0a0a0a] text-white text-center space-y-4 border border-indigo-500/20 shadow-2xl">
          <Rocket className="w-10 h-10 text-indigo-400 mx-auto" />
          <h2 className="text-2xl sm:text-3xl font-light">Community Hub <span className="text-indigo-400 font-medium italic">Launching Soon</span></h2>
          <p className="text-xs sm:text-sm text-white/50 max-w-md mx-auto leading-relaxed">
            We are building real-time peer study rooms powered by AI synthesizers. Stay tuned for the upcoming platform release!
          </p>
        </div>
      </main>

      <MobileNav />
    </div>
  );
};
