import React from 'react';
import { useAuth } from '../context/AuthContext';

interface CategoryPillProps {
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  count?: number;
}

export const CategoryPill: React.FC<CategoryPillProps> = ({
  label,
  isActive = false,
  onClick,
  count,
}) => {
  const { themeMode } = useAuth();
  const isLight = themeMode === 'light';

  return (
    <button
      onClick={onClick}
      className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all duration-200 border flex items-center space-x-1.5 ${
        isActive
          ? 'bg-blue-600 text-white border-blue-500 shadow-md'
          : isLight
          ? 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200 hover:text-slate-900'
          : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
      }`}
    >
      <span>{label}</span>
      {count !== undefined && (
        <span
          className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold ${
            isActive
              ? 'bg-white/20 text-white'
              : isLight
              ? 'bg-slate-200 text-slate-700'
              : 'bg-slate-800 text-slate-400'
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
};

