import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Map,
  CheckCircle2,
  Play,
  Lock,
  Clock,
  BarChart3,
  Sparkles,
  ArrowRight,
  X,
  Layers,
  ChevronRight,
  FolderGit2
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { MobileNav } from '../components/MobileNav';
import { StorageService } from '../services/storage';
import { Roadmap, RoadmapNode, UserProgress } from '../types';

export const RoadmapPage: React.FC = () => {
  const navigate = useNavigate();
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [progress, setProgress] = useState<UserProgress>(StorageService.getProgress());
  const [selectedNode, setSelectedNode] = useState<RoadmapNode | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setRoadmap(StorageService.getRoadmap());
  }, []);

  if (!roadmap) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <Sparkles className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  const filteredPhases = roadmap.phases.map(phase => ({
    ...phase,
    nodes: phase.nodes.filter(node =>
      node.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      node.summary.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(phase => phase.nodes.length > 0);

  return (
    <div id="roadmap-page-container" className="min-h-screen bg-[#050505] text-slate-100 pb-24 md:pb-12">
      <Navbar progress={progress} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
              <Map className="w-3.5 h-3.5" />
              <span>Interactive Learning Journey</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-light text-white">
              {roadmap.dreamTitle} <span className="text-indigo-400 font-medium italic">Roadmap</span>
            </h1>
            <p className="text-white/40 text-xs sm:text-sm mt-1">
              {roadmap.description} • Est. {roadmap.totalEstimatedHours} Hours Total
            </p>
          </div>

          {/* Search Filter */}
          <div className="w-full md:w-64">
            <input
              id="roadmap-search-input"
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Filter nodes..."
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 text-xs sm:text-sm focus:outline-none focus:border-indigo-500/50"
            />
          </div>
        </div>

        {/* Vertical Journey Timeline Canvas */}
        <div className="space-y-12 relative">
          {/* Vertical Connecting Line */}
          <div className="absolute left-6 sm:left-8 top-10 bottom-10 w-[2px] bg-gradient-to-b from-emerald-500 via-indigo-500 to-white/10 rounded-full -z-0" />

          {filteredPhases.map((phase, pIdx) => (
            <div key={phase.id} className="relative z-10 space-y-6">
              {/* Phase Header */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-lg sm:text-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
                  P{pIdx + 1}
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-white">
                    {phase.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/40">
                    {phase.description}
                  </p>
                </div>
              </div>

              {/* Phase Nodes */}
              <div className="pl-12 sm:pl-20 space-y-4">
                {phase.nodes.map((node) => {
                  const isCompleted = node.status === 'completed';
                  const isCurrent = node.status === 'current';
                  const isLocked = node.status === 'locked';

                  return (
                    <motion.div
                      key={node.id}
                      whileHover={{ scale: 1.01 }}
                      onClick={() => setSelectedNode(node)}
                      className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden flex items-center justify-between gap-4 ${
                        isCompleted
                          ? 'bg-white/5 border-white/10 opacity-60 hover:opacity-100'
                          : isCurrent
                          ? 'bg-white/10 p-6 rounded-2xl border border-white/20 shadow-xl shadow-indigo-500/10 scale-102 ring-1 ring-indigo-500/40'
                          : 'bg-white/5 border-white/5 opacity-40 hover:opacity-80'
                      }`}
                    >
                      {/* Node Left Indicator */}
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                            isCompleted
                              ? 'bg-emerald-500 text-black font-bold shadow-lg shadow-emerald-500/20'
                              : isCurrent
                              ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/40 animate-pulse'
                              : 'bg-[#1a1a1a] border border-white/10 text-white/40'
                          }`}
                        >
                          {isCompleted && <CheckCircle2 className="w-5 h-5 text-black" />}
                          {isCurrent && <Play className="w-4 h-4 fill-white text-white ml-0.5" />}
                          {isLocked && <Lock className="w-4 h-4 text-white/40" />}
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold text-sm sm:text-base text-white truncate">
                              {node.title}
                            </h3>
                            {isCurrent && (
                              <span className="text-[9px] font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded uppercase tracking-wider">
                                CURRENT
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-white/40 truncate max-w-xl mt-0.5">
                            {node.summary}
                          </p>
                        </div>
                      </div>

                      {/* Right Meta Info */}
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="hidden sm:inline-flex text-[11px] font-medium text-white/40 px-2.5 py-1 rounded-lg bg-white/5">
                          {node.duration}
                        </span>
                        <ChevronRight className="w-4 h-4 text-white/30" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Node Detail Side Modal */}
      <AnimatePresence>
        {selectedNode && (
          <div
            id="node-detail-backdrop"
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedNode(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={e => e.stopPropagation()}
              className="bg-[#0d0d0d] border border-white/10 rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl space-y-6 relative"
            >
              <button
                id="node-detail-close-btn"
                onClick={() => setSelectedNode(null)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-white/5 text-white/40 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
                  Node Details
                </span>
                <h2 className="text-2xl font-bold text-white">
                  {selectedNode.title}
                </h2>
                <p className="text-white/60 text-sm leading-relaxed">
                  {selectedNode.summary}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-white/40 block mb-0.5">Duration</span>
                  <span className="font-semibold text-white">{selectedNode.duration}</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-white/40 block mb-0.5">Difficulty</span>
                  <span className="font-semibold text-white">{selectedNode.difficulty}</span>
                </div>
              </div>

              {selectedNode.miniProject && (
                <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 space-y-1">
                  <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold">
                    <FolderGit2 className="w-4 h-4" />
                    <span>Mini Project Challenge</span>
                  </div>
                  <p className="text-xs text-white/80 font-medium leading-relaxed">
                    {selectedNode.miniProject}
                  </p>
                </div>
              )}

              <div className="pt-2">
                <button
                  id="node-detail-launch-btn"
                  onClick={() => {
                    navigate(`/lesson?nodeId=${selectedNode.id}`);
                    setSelectedNode(null);
                  }}
                  className="w-full py-3.5 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-tight hover:bg-white/90 transition-all flex items-center justify-center gap-2"
                >
                  <span>Launch Lesson Experience</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <MobileNav />
    </div>
  );
};
