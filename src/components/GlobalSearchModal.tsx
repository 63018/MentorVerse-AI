import React, { useState, useEffect } from 'react';
import { Search, X, Compass, BookOpen, Bot, Award, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PRESET_DREAMS } from '../services/presets';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open triggered from parent or window event
        }
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickLinks = [
    { label: 'Start New Journey', path: '/onboarding', icon: Compass },
    { label: 'View Roadmap', path: '/roadmap', icon: BookOpen },
    { label: 'AI Mentor Workspace', path: '/mentor', icon: Bot },
    { label: 'Progress & Badges', path: '/progress', icon: Award },
  ];

  const filteredPresets = PRESET_DREAMS.filter(p =>
    p.dream.toLowerCase().includes(query.toLowerCase()) ||
    p.domain.toLowerCase().includes(query.toLowerCase()) ||
    p.tagline.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      id="global-search-backdrop"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-start justify-center p-4 pt-16 sm:pt-24 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="global-search-dialog"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
          <input
            id="global-search-input"
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search any dream, topic, lesson, or feature..."
            className="w-full bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400 text-sm focus:outline-none"
            autoFocus
          />
          <button
            id="global-search-close-btn"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Results / Quick Links */}
        <div className="p-4 max-h-[60vh] overflow-y-auto space-y-4">
          {query.trim() === '' ? (
            <div>
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Quick Navigation
              </p>
              <div className="grid grid-cols-2 gap-2">
                {quickLinks.map((link, idx) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        navigate(link.path);
                        onClose();
                      }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-indigo-500/10 hover:border-indigo-500/30 border border-transparent text-left text-sm font-medium text-slate-700 dark:text-slate-200 transition-all"
                    >
                      <Icon className="w-4 h-4 text-indigo-500 shrink-0" />
                      <span>{link.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div>
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Matching Preset Dreams
              </p>
              {filteredPresets.length === 0 ? (
                <div className="py-6 text-center text-slate-400 text-sm">
                  No direct presets found for "{query}". You can create a custom journey in Onboarding!
                  <button
                    onClick={() => {
                      navigate('/onboarding');
                      onClose();
                    }}
                    className="mt-3 block mx-auto px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-medium"
                  >
                    Start Custom Dream: "{query}"
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredPresets.map(preset => (
                    <div
                      key={preset.id}
                      onClick={() => {
                        navigate(`/onboarding?preset=${preset.id}`);
                        onClose();
                      }}
                      className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-indigo-500/10 hover:border-indigo-500/30 transition-all cursor-pointer"
                    >
                      <div>
                        <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                          {preset.dream}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {preset.tagline}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
          <span>Press <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">ESC</kbd> to exit</span>
          <span>MentorVerse AI Global Search</span>
        </div>
      </div>
    </div>
  );
};
