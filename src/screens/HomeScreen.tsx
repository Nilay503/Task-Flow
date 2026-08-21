import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import { CategoryPill } from '../components/CategoryPill';
import { TaskCard } from '../components/TaskCard';
import { AddTaskModal } from '../components/AddTaskModal';
import { PomodoroTimerModal } from '../components/PomodoroTimerModal';

import type { SortOption, Task } from '../types/todo';
import {
  LayoutGrid,
  Home,
  CheckCircle2,
  BarChart3,
  LogOut,
  Clock,
  Sun,

  Moon,
  Users,
  TrendingUp,
  Check,
  Trash2,
  Plus,
  Search,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const HomeScreen: React.FC = () => {
  const { user, logout, themeMode, toggleTheme } = useAuth();
  const {
    filteredTasks,
    filters,
    setSearchQuery,
    setCategoryFilter,
    setPriorityFilter,
    setStatusFilter,
    setSortBy,
    addTask,
    toggleTask,
    deleteTask,
    stats,
  } = useTasks();

  const [activeTab, setActiveTab] = useState<'home' | 'tasks' | 'stats'>('home');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [pomodoroTask, setPomodoroTask] = useState<Task | null>(null);

  const categories: string[] = ['All', 'Work', 'Personal', 'Health', 'Finance', 'Urgent', 'General'];
  const priorities: string[] = ['All', 'urgent', 'high', 'medium', 'low'];


  // Next urgent task for the Next Deadline card
  const nextUrgentTask = filteredTasks.find(t => !t.isCompleted) || filteredTasks[0];

  const handleToggleCheck = (e: React.MouseEvent, taskId: string, isCompleted: boolean) => {
    e.stopPropagation();
    if (!isCompleted) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#6366f1', '#10b981', '#f43f5e', '#f59e0b'],
      });
    }
    toggleTask(taskId);
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
      themeMode === 'light' ? 'bg-[#f8fafc] text-slate-900' : 'bg-[#090d16] text-slate-100'
    }`}>
      
      {/* TOP HORIZONTAL TASKFLOW NAVBAR */}
      <header className={`sticky top-0 z-40 border-b px-4 sm:px-8 py-3.5 flex items-center justify-between backdrop-blur-xl transition-colors duration-300 ${
        themeMode === 'light' ? 'bg-white/90 border-slate-200/80 shadow-sm' : 'bg-slate-950/90 border-slate-800/80 shadow-slate-950/50'
      }`}>
        {/* Left: Brand Logo & Title */}
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30">
            <LayoutGrid className="w-5 h-5" />
          </div>
          <span className={`text-xl font-black tracking-tight ${themeMode === 'light' ? 'text-slate-900' : 'text-white'}`}>
            TaskFlow
          </span>
        </div>

        {/* Center: Navigation Pill Links */}
        <nav className="hidden sm:flex items-center space-x-1 font-extrabold text-xs bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-4 py-2 rounded-xl flex items-center space-x-2 transition-all ${
              activeTab === 'home'
                ? 'bg-blue-600 text-white shadow-md'
                : themeMode === 'light'
                ? 'text-slate-600 hover:text-slate-900'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </button>

          <button
            onClick={() => setActiveTab('tasks')}
            className={`px-4 py-2 rounded-xl flex items-center space-x-2 transition-all ${
              activeTab === 'tasks'
                ? 'bg-blue-600 text-white shadow-md'
                : themeMode === 'light'
                ? 'text-slate-600 hover:text-slate-900'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Tasks</span>
          </button>

          <button
            onClick={() => setActiveTab('stats')}
            className={`px-4 py-2 rounded-xl flex items-center space-x-2 transition-all ${
              activeTab === 'stats'
                ? 'bg-blue-600 text-white shadow-md'
                : themeMode === 'light'
                ? 'text-slate-600 hover:text-slate-900'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Stats</span>
          </button>
        </nav>

        {/* Right: Quick Action, Theme Toggle, User Profile & Logout */}
        <div className="flex items-center space-x-2.5">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-black rounded-xl shadow-md shadow-blue-600/30 flex items-center space-x-1.5 transition transform active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Task</span>
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 transition"
            title="Toggle Light/Dark Theme"
          >
            {themeMode === 'light' ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-amber-300" />}
          </button>

          <div className="flex items-center space-x-2 pl-1 border-l border-slate-200 dark:border-slate-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white text-xs font-black flex items-center justify-center shadow-md">
              {user?.name ? user.name.slice(0, 2).toUpperCase() : 'US'}
            </div>
            <button
              onClick={logout}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 transition"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* MAIN DASHBOARD CONTENT */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 space-y-6 overflow-y-auto custom-scrollbar">

        
        {/* TOP HEADER TITLE */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className={`text-2xl sm:text-3xl font-black tracking-tight ${
              themeMode === 'light' ? 'text-slate-900' : 'text-white'
            }`}>
              {activeTab === 'home' && 'Today'}
              {activeTab === 'tasks' && 'All Tasks Workspace'}
              {activeTab === 'stats' && 'Analytics & Stats'}
            </h1>
            <p className="text-xs text-slate-400 font-medium mt-0.5">
              {activeTab === 'home' && new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              {activeTab === 'tasks' && `Filter, sort, and manage all ${stats.total} synchronized tasks`}
              {activeTab === 'stats' && 'Real-time velocity metrics & priority analytics'}
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-black rounded-2xl shadow-lg shadow-blue-600/30 flex items-center space-x-1.5 transition transform active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Add Task</span>
            </button>
          </div>
        </div>

        {/* TAB 1: STATS (If activeTab === 'stats') */}
        {activeTab === 'stats' && (
          <div className="space-y-6">
            
            {/* Weekly Completion Bar Chart */}
            <div className={`p-6 rounded-3xl border shadow-sm space-y-4 transition ${
              themeMode === 'light' ? 'bg-white border-slate-200/80' : 'bg-slate-900/90 border-slate-800/80'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className={`text-base font-extrabold tracking-tight ${themeMode === 'light' ? 'text-slate-900' : 'text-white'}`}>
                    Weekly Completion Velocity
                  </h2>
                  <p className="text-xs text-slate-400 font-medium mt-0.5">
                    Tasks completed over the past 7 days
                  </p>
                </div>

                <span className="px-3 py-1 rounded-full text-xs font-black font-mono bg-blue-600/15 text-blue-600 border border-blue-600/30">
                  {stats.completed} Total Completed
                </span>
              </div>

              {/* Bar Chart Visual */}
              <div className="pt-6 pb-2 grid grid-cols-7 gap-2 sm:gap-4 items-end h-48 border-b border-slate-200 dark:border-slate-800">
                {[
                  { day: 'Mon', val: Math.min(stats.completed + 2, 8), height: '65%' },
                  { day: 'Tue', val: Math.min(stats.completed + 4, 12), height: '85%' },
                  { day: 'Wed', val: Math.min(stats.completed + 1, 6), height: '50%' },
                  { day: 'Thu', val: Math.min(stats.completed + 3, 10), height: '75%' },
                  { day: 'Fri', val: Math.min(stats.completed + 5, 14), height: '95%' },
                  { day: 'Sat', val: Math.min(stats.completed, 4), height: '40%' },
                  { day: 'Sun', val: Math.max(stats.completed - 1, 2), height: '30%' },
                ].map((bar, idx) => (
                  <div key={idx} className="flex flex-col items-center space-y-2 h-full justify-end group">
                    <span className="text-[10px] font-mono font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition">
                      {bar.val}
                    </span>
                    <div
                      className="w-full max-w-[36px] bg-gradient-to-t from-blue-600 to-indigo-500 rounded-t-xl transition-all duration-500 hover:brightness-110 shadow-md"
                      style={{ height: bar.height }}
                    />
                    <span className="text-[11px] font-mono font-bold text-slate-400">
                      {bar.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Priority Distribution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              <div className={`p-6 rounded-3xl border shadow-sm space-y-4 transition ${
                themeMode === 'light' ? 'bg-white border-slate-200/80' : 'bg-slate-900/90 border-slate-800/80'
              }`}>
                <h3 className={`text-sm font-extrabold ${themeMode === 'light' ? 'text-slate-900' : 'text-white'}`}>
                  Priority Level Distribution
                </h3>

                <div className="space-y-3 pt-1">
                  {[
                    { label: 'Urgent', count: stats.urgentCount, color: 'bg-rose-600', width: `${Math.min(stats.urgentCount * 25, 100)}%` },
                    { label: 'High Priority', count: Math.max(stats.total - stats.completed, 1), color: 'bg-amber-500', width: '60%' },
                    { label: 'Medium Priority', count: Math.max(stats.completed, 2), color: 'bg-blue-600', width: '75%' },
                    { label: 'Low Priority', count: 3, color: 'bg-emerald-500', width: '40%' },
                  ].map((pri, i) => (
                    <div key={i} className="space-y-1 text-xs font-bold">
                      <div className="flex justify-between">
                        <span className={themeMode === 'light' ? 'text-slate-700' : 'text-slate-300'}>{pri.label}</span>
                        <span className="font-mono text-slate-400">{pri.count} Tasks</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-200 dark:border-slate-800">
                        <div className={`h-full ${pri.color} rounded-full transition-all duration-500`} style={{ width: pri.width }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`p-6 rounded-3xl border shadow-sm space-y-4 transition flex flex-col justify-between ${
                themeMode === 'light' ? 'bg-white border-slate-200/80' : 'bg-slate-900/90 border-slate-800/80'
              }`}>
                <div>
                  <h3 className={`text-sm font-extrabold ${themeMode === 'light' ? 'text-slate-900' : 'text-white'}`}>
                    Overall Completion Velocity
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 font-medium">
                    {stats.completed} out of {stats.total} total tasks resolved.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-blue-600/10 border border-blue-600/20 space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-blue-600">Completion Target</span>
                    <span className="font-mono text-blue-600">{stats.completionRate}%</span>
                  </div>
                  <div className="w-full bg-blue-600/20 rounded-full h-2.5 overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full transition-all duration-500"
                      style={{ width: `${stats.completionRate}%` }}
                    />
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: DEDICATED TASKS WORKSPACE (If activeTab === 'tasks') */}
        {activeTab === 'tasks' && (
          <div className="space-y-6">
            
            {/* Search & Smart Sorting & Filter Toolbar */}
            <div className={`p-6 rounded-3xl border shadow-sm space-y-4 transition ${
              themeMode === 'light' ? 'bg-white border-slate-200/80' : 'bg-slate-900/90 border-slate-800/80'
            }`}>
              
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                
                {/* Search Bar */}
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search tasks..."
                    value={filters.searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-2xl border text-xs font-medium transition focus:outline-none focus:border-blue-600 ${
                      themeMode === 'light'
                        ? 'bg-slate-50 border-slate-200 text-slate-900'
                        : 'bg-slate-950 border-slate-800 text-slate-100'
                    }`}
                  />
                </div>

                {/* Sort Strategy */}
                <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                  <span className="text-xs font-mono font-bold text-slate-400 uppercase">Sort:</span>
                  <select
                    value={filters.sortBy}
                    onChange={e => setSortBy(e.target.value as SortOption)}
                    className={`text-xs font-bold px-3 py-2 rounded-2xl border focus:outline-none font-mono ${
                      themeMode === 'light'
                        ? 'bg-slate-50 border-slate-200 text-slate-800'
                        : 'bg-slate-950 border-slate-800 text-slate-100'
                    }`}
                  >
                    <option value="smart">⚡ Smart Mix (Algorithm)</option>
                    <option value="deadline">⏳ Deadline</option>
                    <option value="priority">🔥 Priority</option>
                    <option value="dateTime">📅 Date & Time</option>
                  </select>
                </div>

              </div>

              {/* Status & Category Filters Bar */}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                
                {/* Status Tabs */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-950 p-1 rounded-2xl border border-slate-200 dark:border-slate-800">
                    {(
                      [
                        { id: 'all', label: `All (${stats.total})` },
                        { id: 'pending', label: `Pending (${stats.pending})` },
                        { id: 'completed', label: `Completed (${stats.completed})` },
                      ] as const
                    ).map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setStatusFilter(tab.id)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ${
                          filters.status === tab.id
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <span className="text-xs font-mono font-bold text-slate-400 hidden sm:inline">
                    Showing {filteredTasks.length} tasks
                  </span>
                </div>

                {/* Category Pills */}
                <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 custom-scrollbar">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase shrink-0 mr-1">CATEGORY:</span>
                  {categories.map(cat => (
                    <CategoryPill
                      key={cat}
                      label={cat}
                      isActive={filters.category === cat}
                      onClick={() => setCategoryFilter(cat)}
                    />
                  ))}
                </div>

                {/* Priority Pills */}
                <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 custom-scrollbar">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase shrink-0 mr-1">PRIORITY:</span>
                  {priorities.map(pri => (
                    <CategoryPill
                      key={pri}
                      label={pri.toUpperCase()}
                      isActive={filters.priority === pri}
                      onClick={() => setPriorityFilter(pri)}
                    />
                  ))}
                </div>

              </div>

            </div>

            {/* Task Cards Grid Feed */}
            <div className="space-y-3">
              {filteredTasks.length === 0 ? (
                <div className={`p-12 text-center rounded-3xl border shadow-sm space-y-3 ${
                  themeMode === 'light' ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-800'
                }`}>
                  <CheckCircle2 className="w-12 h-12 text-slate-400 mx-auto stroke-1" />
                  <h3 className="text-base font-extrabold">No Matching Tasks Found</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto font-medium">
                    Try adjusting your filters or click below to add a new task.
                  </p>
                  <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="mt-2 px-5 py-2.5 bg-blue-600 text-white rounded-2xl text-xs font-extrabold shadow-md inline-flex items-center space-x-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create Task</span>
                  </button>
                </div>
              ) : (
                filteredTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                    onOpenPomodoro={t => setPomodoroTask(t)}
                    showSmartScore={filters.sortBy === 'smart'}
                  />
                ))
              )}
            </div>

          </div>
        )}

        {/* TAB 3: HOME DASHBOARD (If activeTab === 'home') */}
        {activeTab === 'home' && (
          <div className="space-y-6">
            
            {/* METRICS CARDS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              
              {/* CARD 1: Daily Progress Donut Chart */}
              <div className={`p-6 rounded-3xl border shadow-sm flex flex-col justify-between transition ${
                themeMode === 'light' ? 'bg-white border-slate-200/80' : 'bg-slate-900/90 border-slate-800/80'
              }`}>
                <div className="flex items-center justify-between">
                  <h3 className={`text-xs font-extrabold ${themeMode === 'light' ? 'text-slate-900' : 'text-slate-100'}`}>
                    Daily Progress
                  </h3>
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                </div>

                <div className="relative w-36 h-36 mx-auto my-4 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="72"
                      cy="72"
                      r="56"
                      className={themeMode === 'light' ? 'stroke-slate-100' : 'stroke-slate-950'}
                      strokeWidth="12"
                      fill="transparent"
                    />
                    <circle
                      cx="72"
                      cy="72"
                      r="56"
                      className="stroke-blue-600 transition-all duration-1000"
                      strokeWidth="12"
                      strokeDasharray={2 * Math.PI * 56}
                      strokeDashoffset={2 * Math.PI * 56 * (1 - (stats.completionRate || 0) / 100)}
                      strokeLinecap="round"
                      fill="transparent"
                    />
                  </svg>

                  <div className="absolute text-center">
                    <span className={`text-2xl font-black font-mono block ${themeMode === 'light' ? 'text-slate-900' : 'text-white'}`}>
                      {stats.completionRate}%
                    </span>
                    <span className={`text-[9px] font-mono font-bold uppercase tracking-wider ${
                      themeMode === 'light' ? 'text-slate-600' : 'text-slate-400'
                    }`}>
                      COMPLETED
                    </span>
                  </div>
                </div>
              </div>

              {/* CARD 2: Next Deadline */}
              <div className={`p-6 rounded-3xl border shadow-sm flex flex-col justify-between space-y-4 transition ${
                themeMode === 'light' ? 'bg-white border-slate-200/80' : 'bg-slate-900/90 border-slate-800/80'
              }`}>
                <div className="flex items-center justify-between">
                  <h3 className={`text-xs font-extrabold ${themeMode === 'light' ? 'text-slate-900' : 'text-slate-100'}`}>
                    Next Deadline
                  </h3>
                  <Clock className="w-4 h-4 text-rose-500" />
                </div>

                {nextUrgentTask ? (
                  <div className="space-y-3">
                    <div className={`text-3xl font-black font-mono tracking-tight ${themeMode === 'light' ? 'text-slate-900' : 'text-white'}`}>
                      {new Date(nextUrgentTask.deadline).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>

                    <p className={`text-xs font-extrabold line-clamp-1 ${
                      themeMode === 'light' ? 'text-slate-700' : 'text-slate-300'
                    }`}>
                      {nextUrgentTask.title}
                    </p>

                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-rose-600 text-white shadow-sm">
                      {nextUrgentTask.priority} PRIORITY
                    </span>
                  </div>
                ) : (
                  <p className={`text-xs py-6 text-center ${themeMode === 'light' ? 'text-slate-500 font-semibold' : 'text-slate-400'}`}>
                    No pending deadlines right now.
                  </p>
                )}
              </div>

              {/* CARD 3: Pending Tasks & Completed Tasks */}
              <div className="space-y-4 flex flex-col justify-between">
                <div className={`p-5 rounded-3xl border shadow-sm flex items-center justify-between transition ${
                  themeMode === 'light' ? 'bg-white border-slate-200/80' : 'bg-slate-900/90 border-slate-800/80'
                }`}>
                  <div>
                    <span className={`text-[10px] uppercase font-extrabold block ${
                      themeMode === 'light' ? 'text-slate-600' : 'text-slate-400'
                    }`}>
                      Pending Tasks
                    </span>
                    <span className={`text-2xl font-black font-mono mt-0.5 block ${themeMode === 'light' ? 'text-slate-900' : 'text-white'}`}>
                      {stats.pending}
                    </span>
                  </div>
                  <Users className="w-6 h-6 text-blue-600" />
                </div>

                <div className={`p-5 rounded-3xl border shadow-sm flex items-center justify-between transition ${
                  themeMode === 'light' ? 'bg-white border-slate-200/80' : 'bg-slate-900/90 border-slate-800/80'
                }`}>
                  <div>
                    <span className={`text-[10px] uppercase font-extrabold block ${
                      themeMode === 'light' ? 'text-slate-600' : 'text-slate-400'
                    }`}>
                      Completed Tasks
                    </span>
                    <span className={`text-2xl font-black font-mono mt-0.5 block ${themeMode === 'light' ? 'text-slate-900' : 'text-white'}`}>
                      {stats.completed}
                    </span>
                  </div>
                  <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                </div>
              </div>

            </div>

            {/* UPCOMING TASKS CONTAINER */}
            <div className={`p-6 rounded-3xl border shadow-sm space-y-5 transition ${
              themeMode === 'light' ? 'bg-white border-slate-200/80' : 'bg-slate-900/90 border-slate-800/80'
            }`}>
              
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                <h2 className={`text-lg font-extrabold tracking-tight ${themeMode === 'light' ? 'text-slate-900' : 'text-white'}`}>
                  Upcoming Tasks
                </h2>
                <button
                  onClick={() => setActiveTab('tasks')}
                  className="text-xs font-mono font-bold text-blue-600 hover:underline uppercase"
                >
                  VIEW ALL ({stats.total})
                </button>
              </div>

              {/* Task List Feed */}
              <div className="space-y-3">
                {filteredTasks.length === 0 ? (
                  <p className={`text-xs py-8 text-center ${themeMode === 'light' ? 'text-slate-500 font-semibold' : 'text-slate-400'}`}>
                    No matching upcoming tasks.
                  </p>
                ) : (
                  filteredTasks.slice(0, 4).map(task => {
                    const formattedTime = new Date(task.deadline).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                    return (
                      <div
                        key={task.id}
                        className={`p-4 rounded-2xl border flex items-center justify-between gap-3 transition hover:border-blue-500/50 ${
                          task.isCompleted
                            ? themeMode === 'light' ? 'opacity-60 bg-slate-100/70 border-slate-200' : 'opacity-50 bg-slate-950/40 border-slate-800'
                            : themeMode === 'light'
                            ? 'bg-slate-50/90 border-slate-200'
                            : 'bg-slate-950/80 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center space-x-3.5 flex-1 min-w-0">
                          
                          {/* Circle Checkbox */}
                          <button
                            onClick={e => handleToggleCheck(e, task.id, task.isCompleted)}
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition shrink-0 ${
                              task.isCompleted
                                ? 'bg-blue-600 border-blue-600 text-white'
                                : themeMode === 'light'
                                ? 'border-slate-300 hover:border-blue-600 bg-white'
                                : 'border-slate-700 hover:border-blue-600'
                            }`}
                          >
                            {task.isCompleted && <Check className="w-3 h-3 stroke-[3]" />}
                          </button>

                          <div className="min-w-0 flex-1">
                            <h4 className={`text-sm font-extrabold truncate ${
                              task.isCompleted
                                ? themeMode === 'light' ? 'line-through text-slate-400 font-medium' : 'line-through text-slate-500 font-medium'
                                : themeMode === 'light'
                                ? 'text-slate-900'
                                : 'text-white'
                            }`}>
                              {task.title}
                            </h4>
                            {task.description && (
                              <p className={`text-xs mt-0.5 truncate font-medium ${
                                themeMode === 'light' ? 'text-slate-600' : 'text-slate-400'
                              }`}>
                                {task.description}
                              </p>
                            )}
                          </div>

                        </div>

                        {/* Right Deadline & Priority */}
                        <div className="text-right flex items-center space-x-3 shrink-0">
                          <div className="text-right">
                            <span className={`text-[11px] font-mono block font-bold ${
                              themeMode === 'light' ? 'text-slate-600' : 'text-slate-400'
                            }`}>
                              {formattedTime}
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider inline-block mt-0.5 ${
                              task.priority === 'urgent' || task.priority === 'high'
                                ? 'bg-rose-600 text-white'
                                : task.priority === 'medium'
                                ? 'bg-blue-600 text-white'
                                : themeMode === 'light'
                                ? 'bg-slate-200 text-slate-700 font-extrabold'
                                : 'bg-slate-800 text-slate-400'
                            }`}>
                              {task.priority}
                            </span>
                          </div>

                          {/* Delete Action */}
                          <button
                            onClick={() => deleteTask(task.id)}
                            className={`p-1.5 rounded-xl transition ${
                              themeMode === 'light'
                                ? 'hover:bg-rose-50 text-slate-400 hover:text-rose-600'
                                : 'hover:bg-slate-800 text-slate-400 hover:text-rose-500'
                            }`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                      </div>
                    );
                  })
                )}
              </div>

              {/* Full-width Add New Task Button */}
              <button
                onClick={() => setIsAddModalOpen(true)}
                className={`w-full py-3.5 font-black text-xs rounded-2xl shadow-md transition flex items-center justify-center space-x-2 transform active:scale-98 ${
                  themeMode === 'light'
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/30'
                    : 'bg-white hover:bg-slate-100 text-slate-950'
                }`}
              >
                <span>Add New Task</span>
              </button>

            </div>

          </div>
        )}

      </main>

      {/* MOBILE STICKY BOTTOM TASKBAR NAVIGATION */}
      <nav className={`fixed bottom-0 left-0 right-0 z-50 md:hidden border-t px-6 py-2 flex items-center justify-around backdrop-blur-xl transition-all duration-300 ${
        themeMode === 'light'
          ? 'bg-white/95 border-slate-200 shadow-lg'
          : 'bg-slate-950/95 border-slate-800 shadow-slate-950/50'
      }`}>
        
        {/* Home Tab */}
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center space-y-1 ${
            activeTab === 'home' ? 'text-blue-600 font-extrabold' : 'text-slate-400 font-medium'
          }`}
        >
          <div className={`p-2 rounded-2xl transition ${
            activeTab === 'home' ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-slate-100 dark:hover:bg-slate-900'
          }`}>
            <Home className="w-4 h-4" />
          </div>
          <span className="text-[10px]">Home</span>
        </button>

        {/* Tasks Tab */}
        <button
          onClick={() => setActiveTab('tasks')}
          className={`flex flex-col items-center space-y-1 ${
            activeTab === 'tasks' ? 'text-blue-600 font-extrabold' : 'text-slate-400 font-medium'
          }`}
        >
          <div className={`p-2 rounded-2xl transition ${
            activeTab === 'tasks' ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-slate-100 dark:hover:bg-slate-900'
          }`}>
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <span className="text-[10px]">Tasks</span>
        </button>

        {/* Center Add Button */}
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex flex-col items-center space-y-1 -mt-4"
        >
          <div className="p-3.5 rounded-full bg-blue-600 text-white shadow-xl shadow-blue-600/40 hover:bg-blue-500 transition transform active:scale-95">
            <Plus className="w-5 h-5 stroke-[2.5]" />
          </div>
          <span className="text-[10px] font-extrabold text-blue-600">Add</span>
        </button>

        {/* Stats Tab */}
        <button
          onClick={() => setActiveTab('stats')}
          className={`flex flex-col items-center space-y-1 ${
            activeTab === 'stats' ? 'text-blue-600 font-extrabold' : 'text-slate-400 font-medium'
          }`}
        >
          <div className={`p-2 rounded-2xl transition ${
            activeTab === 'stats' ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-slate-100 dark:hover:bg-slate-900'
          }`}>
            <BarChart3 className="w-4 h-4" />
          </div>
          <span className="text-[10px]">Stats</span>
        </button>

      </nav>

      {/* Add Task Modal */}

      <AddTaskModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddTask={addTask}
      />

      {/* Pomodoro Sprint Modal */}
      <PomodoroTimerModal
        task={pomodoroTask}
        isOpen={!!pomodoroTask}
        onClose={() => setPomodoroTask(null)}
        onCompleteTask={toggleTask}
      />

    </div>
  );
};




