import React from 'react';
import type { Task } from '../types/todo';
import { PriorityBadge } from './PriorityBadge';
import { Check, Trash2, Clock, Calendar, AlertCircle, Flame } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import confetti from 'canvas-confetti';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onOpenPomodoro?: (task: Task) => void;
  showSmartScore?: boolean;
}

/**
 * Calculates human-readable deadline relative string
 */
function formatDeadlineText(deadlineIso: string, isCompleted: boolean): { text: string; isOverdue: boolean } {
  if (isCompleted) return { text: 'Completed', isOverdue: false };

  const now = new Date().getTime();
  const deadline = new Date(deadlineIso).getTime();
  const diffMs = deadline - now;
  const diffHours = Math.round(diffMs / (1000 * 60 * 60));

  if (diffMs < 0) {
    const overdueHours = Math.abs(diffHours);
    return {
      text: overdueHours === 0 ? 'Overdue!' : `Overdue by ${overdueHours}h`,
      isOverdue: true,
    };
  }

  if (diffHours === 0) return { text: 'Due in < 1 hour', isOverdue: false };
  if (diffHours < 24) return { text: `Due in ${diffHours} hours`, isOverdue: false };
  const diffDays = Math.round(diffHours / 24);
  return { text: `Due in ${diffDays} days`, isOverdue: false };
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggle,
  onDelete,
  onOpenPomodoro,
  showSmartScore = false,
}) => {
  const { themeMode } = useAuth();
  const { text: deadlineText, isOverdue } = formatDeadlineText(task.deadline, task.isCompleted);
  const formattedScheduledTime = new Date(task.dateTime).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  const formattedDate = new Date(task.dateTime).toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
  });

  const handleToggleCheck = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!task.isCompleted) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#6366f1', '#10b981', '#f43f5e', '#f59e0b'],
      });
    }
    onToggle(task.id);
  };

  const isLight = themeMode === 'light';

  return (
    <div
      className={`border rounded-3xl p-4.5 space-y-3 shadow-md transition-all duration-300 group ${
        task.isCompleted
          ? isLight ? 'border-slate-200 bg-slate-100/70 opacity-60' : 'border-slate-800/60 opacity-60 bg-slate-950/40'
          : isOverdue
          ? isLight ? 'border-rose-300 bg-rose-50/80' : 'border-rose-500/50 bg-rose-950/15'
          : isLight
          ? 'bg-white border-slate-200/90 hover:border-blue-500'
          : 'bg-slate-900/90 border-slate-800/80 hover:border-blue-500'
      }`}
    >
      {/* Top Header Row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start space-x-3 flex-1 min-w-0">
          
          {/* Checkbox Trigger */}
          <button
            onClick={handleToggleCheck}
            className={`mt-0.5 w-5 h-5 rounded-xl border-2 flex items-center justify-center transition-all duration-200 shrink-0 ${
              task.isCompleted
                ? 'bg-emerald-500 border-emerald-500 text-white shadow-md'
                : isLight
                ? 'border-slate-300 hover:border-blue-600 bg-white'
                : 'border-slate-700 hover:border-blue-400 bg-slate-950'
            }`}
          >
            {task.isCompleted && <Check className="w-3.5 h-3.5 stroke-[3]" />}
          </button>

          {/* Title & Description */}
          <div className="min-w-0 flex-1">
            <h3
              className={`text-sm font-extrabold tracking-tight transition ${
                task.isCompleted
                  ? isLight ? 'line-through text-slate-400 font-medium' : 'line-through text-slate-500 font-medium'
                  : isLight ? 'text-slate-900' : 'text-slate-100'
              }`}
            >
              {task.title}
            </h3>
            {task.description ? (
              <p className={`text-xs mt-1 leading-relaxed line-clamp-2 font-medium ${
                isLight ? 'text-slate-600' : 'text-slate-400'
              }`}>
                {task.description}
              </p>
            ) : null}
          </div>

        </div>

        {/* Action Triggers */}
        <div className="flex items-center space-x-1.5 shrink-0">
          {/* Pomodoro Focus Button */}
          {onOpenPomodoro && !task.isCompleted && (
            <button
              onClick={() => onOpenPomodoro(task)}
              className={`p-1.5 rounded-xl border transition ${
                isLight
                  ? 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100'
                  : 'bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20 border-indigo-500/30'
              }`}
              title="Start Pomodoro Sprint"
            >
              <Flame className="w-4 h-4 text-amber-500" />
            </button>
          )}

          {/* Delete Trigger */}
          <button
            onClick={() => onDelete(task.id)}
            className={`p-1.5 rounded-xl border transition ${
              isLight
                ? 'bg-slate-100 text-slate-500 hover:text-rose-600 hover:bg-rose-50 border-slate-200'
                : 'bg-slate-950/80 text-slate-500 hover:text-rose-400 hover:bg-slate-800 border-slate-800'
            }`}
            title="Delete task"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Meta Pills & Badges */}
      <div className={`pt-1 flex flex-wrap items-center justify-between gap-2 text-xs border-t ${
        isLight ? 'border-slate-200/80' : 'border-slate-800/60'
      }`}>
        
        <div className="flex flex-wrap items-center gap-2">
          {/* Priority Badge */}
          <PriorityBadge priority={task.priority} showScore={showSmartScore ? task.urgencyScore : undefined} />

          {/* Category Pill */}
          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${
            isLight
              ? 'bg-slate-100 text-blue-700 border-slate-200'
              : 'bg-slate-950 text-indigo-300 border-slate-800'
          }`}>
            {task.category}
          </span>
        </div>

        {/* Scheduled Time & Deadline Indicator */}
        <div className={`flex items-center space-x-3 text-[11px] font-mono ${
          isLight ? 'text-slate-600 font-bold' : 'text-slate-400'
        }`}>
          <span className="flex items-center space-x-1">
            <Calendar className={`w-3 h-3 ${isLight ? 'text-slate-500' : 'text-slate-500'}`} />
            <span>{formattedDate}, {formattedScheduledTime}</span>
          </span>

          <span
            className={`flex items-center space-x-1 font-bold ${
              isOverdue
                ? 'text-rose-600 dark:text-rose-400 font-extrabold animate-pulse'
                : task.isCompleted
                ? isLight ? 'text-slate-400' : 'text-slate-500'
                : isLight ? 'text-blue-700' : 'text-amber-400'
            }`}
          >
            {isOverdue ? <AlertCircle className="w-3 h-3 text-rose-500" /> : <Clock className="w-3 h-3" />}
            <span>{deadlineText}</span>
          </span>
        </div>

      </div>
    </div>
  );
};

