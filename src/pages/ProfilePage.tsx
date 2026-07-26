import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Sparkles,
  Settings,
  RefreshCw,
  Compass,
  Download,
  Trash2,
  Award,
  CheckCircle2
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { MobileNav } from '../components/MobileNav';
import { StorageService } from '../services/storage';
import { PRESET_DREAMS } from '../services/presets';
import { UserProgress, DreamProfile } from '../types';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<DreamProfile | null>(StorageService.getProfile());
  const [progress, setProgress] = useState<UserProgress>(StorageService.getProgress());

  const handleSwitchPreset = (presetId: string) => {
    StorageService.loadPresetDream(presetId);
    setProfile(StorageService.getProfile());
    setProgress(StorageService.getProgress());
    navigate('/dashboard');
  };

  const handleResetData = () => {
    if (window.confirm('Are you sure you want to reset all progress data?')) {
      localStorage.clear();
      StorageService.loadPresetDream('ai-engineer');
      navigate('/');
    }
  };

  return (
    <div id="profile-page" className="min-h-screen bg-[#050505] text-slate-100 pb-24 md:pb-12">
      <Navbar progress={progress} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Header */}
        <div className="border-b border-white/5 pb-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl shadow-xl shadow-indigo-500/20">
            MV
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-light text-white">
              User Profile & <span className="text-indigo-400 font-medium italic">Settings</span>
            </h1>
            <p className="text-white/40 text-xs sm:text-sm mt-0.5">
              Current Active Dream: <strong className="text-indigo-400 font-medium">{profile?.dream}</strong>
            </p>
          </div>
        </div>

        {/* Current Dream Profile Configuration */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-2xl space-y-4">
          <h2 className="font-bold text-lg text-white">
            Active Journey Parameters
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-[#0d0d0d] border border-white/5 space-y-0.5">
              <span className="text-white/40 block">Domain</span>
              <span className="font-semibold text-white">{profile?.domain}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#0d0d0d] border border-white/5 space-y-0.5">
              <span className="text-white/40 block">Skill Level</span>
              <span className="font-semibold text-white">{profile?.skillLevel}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#0d0d0d] border border-white/5 space-y-0.5">
              <span className="text-white/40 block">Daily Study</span>
              <span className="font-semibold text-white">{profile?.studyTime}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#0d0d0d] border border-white/5 space-y-0.5">
              <span className="text-white/40 block">Target Timeline</span>
              <span className="font-semibold text-white">{profile?.targetDuration}</span>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => navigate('/onboarding')}
              className="px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-xs transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20"
            >
              <Compass className="w-4 h-4" />
              <span>Launch New Custom Journey</span>
            </button>
          </div>
        </div>

        {/* Preset Switcher */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-2xl space-y-4">
          <h2 className="font-bold text-lg text-white">
            Instant Demo Journey Presets
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {PRESET_DREAMS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => handleSwitchPreset(preset.id)}
                className={`p-4 rounded-2xl border text-left text-xs font-medium transition-all ${
                  profile?.dream === preset.dream
                    ? 'bg-indigo-500/10 border-indigo-500/40 text-white font-semibold'
                    : 'bg-[#0d0d0d] border-white/5 hover:bg-white/5 text-white/70'
                }`}
              >
                <span className="font-bold block text-sm mb-1 text-white">{preset.dream}</span>
                <span className="text-white/40 text-[11px] leading-tight block">{preset.tagline}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Data Reset */}
        <div className="p-6 rounded-3xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-sm text-rose-300">
              Reset Progress & Local Storage
            </h3>
            <p className="text-xs text-rose-400 mt-0.5">
              Clears saved roadmaps, chat history, and XP progress.
            </p>
          </div>

          <button
            onClick={handleResetData}
            className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs transition-all flex items-center gap-1.5 shrink-0 shadow-lg shadow-rose-600/30"
          >
            <Trash2 className="w-4 h-4" />
            <span>Reset Data</span>
          </button>
        </div>
      </main>

      <MobileNav />
    </div>
  );
};
