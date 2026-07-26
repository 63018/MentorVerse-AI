import React from 'react';
import { Award, Zap } from 'lucide-react';

interface XPProgressProps {
  xp: number;
  level: number;
  className?: string;
}

export const XPProgress: React.FC<XPProgressProps> = ({ xp, level, className = '' }) => {
  const currentLevelXp = (level - 1) * 200;
  const nextLevelXp = level * 200;
  const progressInLevel = xp - currentLevelXp;
  const percent = Math.min(100, Math.max(0, (progressInLevel / 200) * 100));

  return (
    <div
      id="xp-progress-container"
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-medium text-xs sm:text-sm ${className}`}
    >
      <div className="flex items-center gap-1 font-semibold">
        <Award className="w-4 h-4 text-indigo-500" />
        <span>Lvl {level}</span>
      </div>

      <div className="w-16 sm:w-20 bg-indigo-950/20 dark:bg-indigo-950/50 rounded-full h-1.5 overflow-hidden">
        <div
          className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>

      <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
        {xp} XP
      </span>
    </div>
  );
};
