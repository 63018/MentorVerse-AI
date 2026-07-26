import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Compass,
  Map,
  Bot,
  Award,
  Search,
  Sparkles,
  Menu,
  X,
  Users,
  FolderGit2,
  BookOpenCheck
} from 'lucide-react';
import { StreakBadge } from './StreakBadge';
import { XPProgress } from './XPProgress';
import { GlobalSearchModal } from './GlobalSearchModal';
import { UserProgress } from '../types';

interface NavbarProps {
  progress: UserProgress;
}

export const Navbar: React.FC<NavbarProps> = ({ progress }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Home', path: '/dashboard', icon: Sparkles },
    { label: 'Roadmap', path: '/roadmap', icon: Map },
    { label: 'AI Mentor', path: '/mentor', icon: Bot },
    { label: 'Assessment', path: '/assessment', icon: BookOpenCheck },
    { label: 'Projects', path: '/projects', icon: FolderGit2 },
    { label: 'Progress', path: '/progress', icon: Award },
    { label: 'Community', path: '/community', icon: Users, isComingSoon: true },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <header
        id="app-main-navbar"
        className="sticky top-0 z-40 w-full bg-[#050505]/90 backdrop-blur-xl border-b border-white/5 transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo & Brand */}
          <Link
            id="nav-logo-link"
            to="/dashboard"
            className="flex items-center gap-3 group transition-transform active:scale-98 shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 p-0.5 shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all">
              <div className="w-full h-full bg-[#0a0a0a] rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-indigo-400 group-hover:rotate-12 transition-transform" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-white tracking-tight">
                MentorVerse AI
              </span>
              <span className="text-[10px] font-bold text-indigo-400 -mt-0.5 tracking-widest uppercase">
                Turn Dreams Into Mastery
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav id="nav-desktop-links" className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs lg:text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'text-white bg-indigo-500/10 border border-indigo-500/20 font-semibold shadow-sm'
                      : 'text-white/50 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-indigo-400' : 'text-white/40'}`} />
                  <span>{link.label}</span>
                  {link.isComingSoon && (
                    <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded-full bg-indigo-500/20 text-indigo-400 ml-0.5">
                      Soon
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Search Button */}
            <button
              id="nav-search-trigger-btn"
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white/40 hover:text-white text-xs transition-all hover:bg-white/10"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search...</span>
              <kbd className="hidden lg:inline-block text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-white/50 font-mono">
                ⌘K
              </kbd>
            </button>

            {/* Streak & XP */}
            <div className="hidden sm:flex items-center gap-2">
              <StreakBadge days={progress.streakDays} />
              <XPProgress xp={progress.xp} level={progress.level} />
            </div>

            {/* User Profile Avatar Link */}
            <Link
              id="nav-profile-avatar-link"
              to="/profile"
              className="w-10 h-10 rounded-full border border-white/10 p-0.5 transition-transform hover:scale-105"
              title="Profile & Settings"
            >
              <div className="w-full h-full rounded-full bg-[#1a1a1a] flex items-center justify-center text-xs font-bold text-white">
                MV
              </div>
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              id="nav-mobile-hamburger-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-white/70 hover:bg-white/5"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-b border-white/10 bg-[#0a0a0a]/95 backdrop-blur-lg px-4 py-3 space-y-2 animate-in slide-in-from-top duration-200">
            <div className="flex items-center justify-between pb-2 border-b border-white/5">
              <StreakBadge days={progress.streakDays} />
              <XPProgress xp={progress.xp} level={progress.level} />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl text-xs font-medium ${
                      active
                        ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-semibold'
                        : 'text-white/70 hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-indigo-400" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Global Search Overlay */}
      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};
