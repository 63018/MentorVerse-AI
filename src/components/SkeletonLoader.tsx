import React from 'react';

interface SkeletonLoaderProps {
  lines?: number;
  className?: string;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ lines = 3, className = '' }) => {
  return (
    <div id="skeleton-loader-container" className={`space-y-3 animate-pulse ${className}`}>
      <div className="h-6 bg-slate-200 dark:bg-slate-800/80 rounded-lg w-2/3" />
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`h-4 bg-slate-200 dark:bg-slate-800/60 rounded-md ${
            i === lines - 1 ? 'w-1/2' : 'w-full'
          }`}
        />
      ))}
    </div>
  );
};
