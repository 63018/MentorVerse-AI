import React from 'react';
import { CheckCircle2, AlertTriangle, AlertCircle } from 'lucide-react';

interface KnowledgeGapCardProps {
  topic: string;
  status: 'mastered' | 'improving' | 'weak';
  onClick?: () => void;
}

export const KnowledgeGapCard: React.FC<KnowledgeGapCardProps> = ({ topic, status, onClick }) => {
  const getStyle = () => {
    switch (status) {
      case 'mastered':
        return {
          bg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300',
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />,
          label: 'Mastered'
        };
      case 'improving':
        return {
          bg: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300',
          icon: <AlertTriangle className="w-4 h-4 text-indigo-400 shrink-0" />,
          label: 'Improving'
        };
      case 'weak':
      default:
        return {
          bg: 'bg-rose-500/10 border-rose-500/20 text-rose-300',
          icon: <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />,
          label: 'Gap'
        };
    }
  };

  const style = getStyle();

  return (
    <div
      id={`knowledge-gap-card-${topic.toLowerCase().replace(/\s+/g, '-')}`}
      onClick={onClick}
      className={`flex items-center justify-between p-3.5 rounded-2xl border ${style.bg} transition-all duration-200 hover:border-indigo-500/40 cursor-pointer`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        {style.icon}
        <span className="font-medium text-sm text-white truncate">{topic}</span>
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md bg-white/10 shrink-0 text-white/80">
        {style.label}
      </span>
    </div>
  );
};
