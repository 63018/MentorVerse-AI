import React from 'react';
import { RefreshCw, AlertCircle } from 'lucide-react';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message = "We couldn't complete that request. Let's try again.",
  onRetry
}) => {
  return (
    <div
      id="error-state-container"
      className="flex flex-col items-center justify-center p-8 rounded-2xl bg-rose-500/5 border border-rose-500/15 text-center max-w-md mx-auto my-6"
    >
      <div className="w-12 h-12 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-500 mb-4">
        <AlertCircle className="w-6 h-6" />
      </div>
      <p className="text-slate-800 dark:text-slate-200 text-sm font-medium mb-5">
        {message}
      </p>
      {onRetry && (
        <button
          id="error-state-retry-btn"
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs sm:text-sm shadow-md transition-all duration-200 active:scale-95"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
};
