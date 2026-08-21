import React from 'react';
import type { PriorityLevel } from '../types/todo';

interface PriorityBadgeProps {
  priority: PriorityLevel;
  showScore?: number;
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority, showScore }) => {
  const styles: Record<PriorityLevel, { bg: string; text: string; border: string; label: string }> = {
    urgent: {
      bg: 'bg-rose-500/20',
      text: 'text-rose-400',
      border: 'border-rose-500/40',
      label: '⚡ URGENT',
    },
    high: {
      bg: 'bg-amber-500/20',
      text: 'text-amber-400',
      border: 'border-amber-500/40',
      label: '🔥 HIGH',
    },
    medium: {
      bg: 'bg-indigo-500/20',
      text: 'text-indigo-400',
      border: 'border-indigo-500/40',
      label: '🔷 MEDIUM',
    },
    low: {
      bg: 'bg-slate-800',
      text: 'text-slate-400',
      border: 'border-slate-700',
      label: '🟢 LOW',
    },
  };

  const style = styles[priority] || styles.medium;

  return (
    <span
      className={`inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider uppercase border shadow-sm ${style.bg} ${style.text} ${style.border}`}
    >
      <span>{style.label}</span>
      {showScore !== undefined && showScore > 0 && (
        <span className="font-mono opacity-80 border-l border-current pl-1 ml-1 text-[9px]">
          Score {showScore}
        </span>
      )}
    </span>
  );
};
