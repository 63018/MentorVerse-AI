import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  FileText,
  Video,
  ExternalLink,
  Sparkles,
  BookMarked
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { MobileNav } from '../components/MobileNav';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { ApiService } from '../services/api';
import { StorageService } from '../services/storage';
import { ResourceItem, UserProgress } from '../types';

export const ResourceLibraryPage: React.FC = () => {
  const [resources, setResources] = useState<ResourceItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState<UserProgress>(StorageService.getProgress());

  const profile = StorageService.getProfile();

  useEffect(() => {
    const fetchResources = async () => {
      setIsLoading(true);
      try {
        const data = await ApiService.recommendResources({
          dream: profile?.dream || 'Mastery',
          skillLevel: profile?.skillLevel || 'Beginner'
        });
        setResources(data);
      } catch (e) {
        console.error('Failed to load resources:', e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchResources();
  }, []);

  return (
    <div id="resources-page" className="min-h-screen bg-[#050505] text-slate-100 pb-24 md:pb-12">
      <Navbar progress={progress} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Header */}
        <div className="border-b border-white/5 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
            <BookMarked className="w-3.5 h-3.5" />
            <span>Curated AI Recommendations</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-light text-white">
            Resource <span className="text-indigo-400 font-medium italic">Vault</span>
          </h1>
          <p className="text-white/40 text-xs sm:text-sm mt-1">
            Top-tier books, documentation, videos, and papers for <strong className="text-white font-medium">{profile?.dream}</strong>.
          </p>
        </div>

        {/* Resources Grid */}
        {isLoading ? (
          <div className="p-8 rounded-3xl bg-[#0a0a0a] border border-white/5">
            <SkeletonLoader lines={5} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resources.map((res, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-xl space-y-3 flex flex-col justify-between hover:border-indigo-500/30 transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                      {res.type} • {res.skillLevel}
                    </span>
                    {res.free && (
                      <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                        Free
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-base text-white">
                    {res.title}
                  </h3>

                  <p className="text-xs text-white/50 leading-relaxed">
                    {res.description}
                  </p>
                </div>

                <a
                  href={`https://www.google.com/search?q=${encodeURIComponent(res.title)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="pt-2 text-xs font-semibold text-indigo-400 hover:underline flex items-center gap-1"
                >
                  <span>Explore Resource</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        )}
      </main>

      <MobileNav />
    </div>
  );
};
