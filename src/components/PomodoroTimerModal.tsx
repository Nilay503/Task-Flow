import React, { useState, useEffect } from 'react';
import type { Task } from '../types/todo';
import { X, Play, Pause, RotateCcw, CheckCircle2, Flame } from 'lucide-react';

interface PomodoroTimerModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onCompleteTask: (id: string) => void;
}

export const PomodoroTimerModal: React.FC<PomodoroTimerModalProps> = ({
  task,
  isOpen,
  onClose,
  onCompleteTask,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60); // 25 min default
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft(prev => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0) {
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, secondsLeft]);

  if (!isOpen || !task) return null;

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const progressPercent = ((25 * 60 - secondsLeft) / (25 * 60)) * 100;

  const handleReset = () => {
    setIsActive(false);
    setSecondsLeft(25 * 60);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 text-center space-y-6 shadow-2xl relative overflow-hidden">
        
        {/* Glow ambient light */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 relative z-10">
          <div className="flex items-center space-x-2">
            <Flame className="w-5 h-5 text-amber-400" />
            <h2 className="text-sm font-extrabold text-white">Pomodoro Focus Sprint</h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Task Info */}
        <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-1 relative z-10 text-left">
          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Focus Target Task</span>
          <h3 className="text-sm font-black text-white">{task.title}</h3>
        </div>

        {/* Circular Countdown Timer */}
        <div className="relative w-48 h-48 mx-auto flex items-center justify-center relative z-10">
          
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="84"
              className="stroke-slate-800"
              strokeWidth="10"
              fill="transparent"
            />
            <circle
              cx="96"
              cy="96"
              r="84"
              className="stroke-indigo-500 transition-all duration-1000"
              strokeWidth="10"
              strokeDasharray={2 * Math.PI * 84}
              strokeDashoffset={2 * Math.PI * 84 * (1 - progressPercent / 100)}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>

          <div className="absolute flex flex-col items-center">
            <span className="text-4xl font-black font-mono text-white tracking-tight">
              {formattedTime}
            </span>
            <span className="text-[10px] text-indigo-400 font-extrabold uppercase tracking-wider mt-1">
              {isActive ? 'Sprint In Progress' : 'Paused'}
            </span>
          </div>

        </div>

        {/* Controls */}
        <div className="flex items-center justify-center space-x-3 relative z-10 pt-2">
          <button
            onClick={() => setIsActive(!isActive)}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-extrabold text-xs rounded-2xl shadow-lg shadow-indigo-600/30 glow-indigo transition flex items-center space-x-2"
          >
            {isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isActive ? 'Pause Session' : 'Start Focus Sprint'}</span>
          </button>

          <button
            onClick={handleReset}
            className="p-3 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white rounded-2xl border border-slate-800 transition"
            title="Reset Timer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              onCompleteTask(task.id);
              onClose();
            }}
            className="p-3 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 rounded-2xl border border-emerald-500/40 transition"
            title="Mark Task Complete"
          >
            <CheckCircle2 className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
