import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  FolderGit2,
  Sparkles,
  CheckCircle2,
  Clock,
  BarChart3,
  ListChecks,
  ArrowRight
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { MobileNav } from '../components/MobileNav';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { ApiService } from '../services/api';
import { StorageService } from '../services/storage';
import { ProjectChallenge, UserProgress } from '../types';

export const ProjectsPage: React.FC = () => {
  const [project, setProject] = useState<ProjectChallenge | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState<UserProgress>(StorageService.getProgress());
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const profile = StorageService.getProfile();

  const fetchProject = async () => {
    setIsLoading(true);
    try {
      const data = await ApiService.generateProject({
        dream: profile?.dream || 'Mastery',
        phaseTitle: 'Current Phase Capstone',
        skillLevel: profile?.skillLevel || 'Intermediate'
      });
      setProject(data);
    } catch (e) {
      console.error('Failed to load project:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
  }, []);

  const toggleStep = (idx: number) => {
    setCompletedSteps(prev =>
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  return (
    <div id="projects-page" className="min-h-screen bg-[#050505] text-slate-100 pb-24 md:pb-12">
      <Navbar progress={progress} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Header */}
        <div className="border-b border-white/5 pb-6 flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-2">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Practical Portfolio Challenge</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-light text-white">
              Hands-on <span className="text-indigo-400 font-medium italic">Project</span>
            </h1>
            <p className="text-white/40 text-xs sm:text-sm mt-1">
              Apply what you learn in real scenarios for <strong className="text-white font-medium">{profile?.dream}</strong>.
            </p>
          </div>

          <button
            onClick={fetchProject}
            disabled={isLoading}
            className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-all"
          >
            Generate New Project
          </button>
        </div>

        {/* Project Card */}
        {isLoading ? (
          <div className="p-8 rounded-3xl bg-[#0a0a0a] border border-white/5">
            <SkeletonLoader lines={6} />
          </div>
        ) : project ? (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-2xl space-y-6">
            <div className="space-y-2 border-b border-white/5 pb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                {project.domain} • {project.difficulty}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {project.title}
              </h2>
              <p className="text-white/60 text-sm leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Implementation Steps */}
            <div className="space-y-3">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-amber-400" />
                <span>Step-by-Step Execution Plan</span>
              </h3>

              <div className="space-y-2">
                {project.steps.map((step, idx) => {
                  const isDone = completedSteps.includes(idx);
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleStep(idx)}
                      className={`p-3.5 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-between cursor-pointer transition-all ${
                        isDone
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300 line-through'
                          : 'bg-[#0d0d0d] border-white/5 text-white/80 hover:bg-white/5'
                      }`}
                    >
                      <span>{step}</span>
                      <CheckCircle2 className={`w-4 h-4 ${isDone ? 'text-emerald-400' : 'text-white/20'}`} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Deliverables & Criteria */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/5 text-xs">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <span className="font-bold text-white block">Deliverables</span>
                <ul className="space-y-1 text-white/60">
                  {project.deliverables.map((d, i) => (
                    <li key={i}>• {d}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <span className="font-bold text-white block">Evaluation Criteria</span>
                <ul className="space-y-1 text-white/60">
                  {project.evaluationCriteria.map((c, i) => (
                    <li key={i}>• {c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : null}
      </main>

      <MobileNav />
    </div>
  );
};
