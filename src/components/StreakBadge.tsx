import React from 'react';
import { Flame } from 'lucide-react';

interface StreakBadgeProps {
  days: number;
  className?: string;
}

export const StreakBadge: React.FC<StreakBadgeProps> = ({ days, className = '' }) => {
  return (
    <div
      id="streak-badge-container"
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 dark:text-amber-400 font-medium text-xs sm:text-sm tracking-wide transition-all duration-300 hover:scale-105 ${className}`}
      title={`${days} Days Active Learning Streak`}
    >
      <Flame className="w-4 h-4 fill-amber-500 animate-pulse text-amber-500" />
      <span>{days} Day Streak</span>
    </div>
  );
};
