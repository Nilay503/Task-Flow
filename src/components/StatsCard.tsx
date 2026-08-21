import React from 'react';
import { CheckCircle2, Clock, AlertTriangle, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface StatsCardProps {
  stats: {
    total: number;
    pending: number;
    completed: number;
    urgentCount: number;
    completionRate: number;
  };
}

export const StatsCard: React.FC<StatsCardProps> = ({ stats }) => {
  const { themeMode } = useAuth();

  return (
    <div className={`glass-panel border rounded-3xl p-5 shadow-xl space-y-4 transition-all duration-300 ${
      themeMode === 'light' ? 'bg-white/80 border-slate-200 shadow-slate-200/50' : 'border-slate-800'
    }`}>
      
      {/* Upper Overview Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-sm font-extrabold tracking-tight flex items-center space-x-2 ${
            themeMode === 'light' ? 'text-slate-900' : 'text-slate-200'
          }`}>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span>Productivity Velocity</span>
          </h2>
          <p className={`text-xs mt-0.5 font-medium ${themeMode === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
            {stats.completed} of {stats.total} total tasks completed
          </p>
        </div>

        {/* Progress Bar & Percentage Pill */}
        <div className="flex items-center space-x-3">
          <div className={`w-36 rounded-full h-2 overflow-hidden border ${
            themeMode === 'light' ? 'bg-slate-200 border-slate-300' : 'bg-slate-950 border-slate-800'
          }`}>
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-indigo-500 transition-all duration-500"
              style={{ width: `${stats.completionRate}%` }}
            />
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-black font-mono bg-emerald-500/20 text-emerald-500 border border-emerald-500/30">
            {stats.completionRate}%
          </span>
        </div>
      </div>

      {/* Metric Badges Grid */}
      <div className="grid grid-cols-3 gap-3 text-xs pt-1">
        
        {/* Pending Card */}
        <div className={`p-3 rounded-2xl border flex items-center space-x-3 transition ${
          themeMode === 'light' ? 'bg-slate-100/90 border-slate-200' : 'bg-slate-950/80 border-slate-800/80'
        }`}>
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <span className={`text-[10px] uppercase font-extrabold block ${themeMode === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>Pending</span>
            <span className={`text-sm font-black font-mono ${themeMode === 'light' ? 'text-slate-900' : 'text-white'}`}>{stats.pending}</span>
          </div>
        </div>

        {/* Completed Card */}
        <div className={`p-3 rounded-2xl border flex items-center space-x-3 transition ${
          themeMode === 'light' ? 'bg-slate-100/90 border-slate-200' : 'bg-slate-950/80 border-slate-800/80'
        }`}>
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div>
            <span className={`text-[10px] uppercase font-extrabold block ${themeMode === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>Done</span>
            <span className="text-sm font-black text-emerald-500 font-mono">{stats.completed}</span>
          </div>
        </div>

        {/* Urgent Alert Card */}
        <div
          className={`p-3 rounded-2xl border flex items-center space-x-3 transition ${
            stats.urgentCount > 0
              ? 'bg-rose-500/15 border-rose-500/30 text-rose-500 glow-rose'
              : themeMode === 'light'
              ? 'bg-slate-100/90 border-slate-200 text-slate-500'
              : 'bg-slate-950/80 border-slate-800 text-slate-400'
          }`}
        >
          <div className="p-2 rounded-xl bg-rose-500/10 text-rose-500">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-extrabold block">Urgent</span>
            <span className="text-sm font-black font-mono">{stats.urgentCount} Tasks</span>
          </div>
        </div>

      </div>
    </div>
  );
};

