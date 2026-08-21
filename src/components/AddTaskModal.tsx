import React, { useState } from 'react';
import type { PriorityLevel, TaskCategory } from '../types/todo';
import { X, Plus, Calendar, Clock, Tag, Flag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: (data: {
    title: string;
    description: string;
    dateTime: string;
    deadline: string;
    priority: PriorityLevel;
    category: TaskCategory;
  }) => Promise<void>;
}

export const AddTaskModal: React.FC<AddTaskModalProps> = ({
  isOpen,
  onClose,
  onAddTask,
}) => {
  const { themeMode } = useAuth();
  const isLight = themeMode === 'light';

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<PriorityLevel>('high');
  const [category, setCategory] = useState<TaskCategory>('Work');
  
  // Default scheduled date (now + 2 hours)
  const defaultDateTime = new Date(Date.now() + 3600000 * 2).toISOString().slice(0, 16);
  const [dateTimeStr, setDateTimeStr] = useState(defaultDateTime);

  // Default deadline (tomorrow end of day)
  const defaultDeadline = new Date(Date.now() + 3600000 * 24).toISOString().slice(0, 16);
  const [deadlineStr, setDeadlineStr] = useState(defaultDeadline);

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    try {
      await onAddTask({
        title: title.trim(),
        description: description.trim(),
        dateTime: new Date(dateTimeStr).toISOString(),
        deadline: new Date(deadlineStr).toISOString(),
        priority,
        category,
      });

      // Reset form & close
      setTitle('');
      setDescription('');
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className={`border rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl animate-in fade-in zoom-in-95 ${
        isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-slate-900 border-slate-800 text-slate-100'
      }`}>
        
        {/* Header */}
        <div className={`flex items-center justify-between border-b pb-3.5 ${
          isLight ? 'border-slate-200' : 'border-slate-800'
        }`}>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-blue-600/15 border border-blue-600/30 flex items-center justify-center text-blue-600">
              <Plus className="w-4 h-4" />
            </div>
            <h2 className={`text-base font-extrabold ${isLight ? 'text-slate-900' : 'text-white'}`}>Create New Task</h2>
          </div>

          <button
            onClick={onClose}
            className={`p-1.5 rounded-xl transition ${
              isLight ? 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* Task Title */}
          <div>
            <label className={`block mb-1 font-bold ${isLight ? 'text-slate-700' : 'text-slate-400'}`}>Task Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Complete React Native CLI TypeScript module"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className={`w-full p-3 rounded-2xl border font-bold focus:outline-none focus:border-blue-600 ${
                isLight ? 'bg-slate-50 text-slate-900 border-slate-200' : 'bg-slate-950 text-slate-100 border-slate-800'
              }`}
            />
          </div>

          {/* Description */}
          <div>
            <label className={`block mb-1 font-bold ${isLight ? 'text-slate-700' : 'text-slate-400'}`}>Description (Optional)</label>
            <textarea
              rows={3}
              placeholder="Add key milestones or notes for this task..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              className={`w-full p-3 rounded-2xl border font-medium leading-relaxed focus:outline-none focus:border-blue-600 ${
                isLight ? 'bg-slate-50 text-slate-900 border-slate-200' : 'bg-slate-950 text-slate-100 border-slate-800'
              }`}
            />
          </div>

          {/* Date-Time & Deadline Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={`block mb-1 font-bold flex items-center space-x-1 ${isLight ? 'text-slate-700' : 'text-slate-400'}`}>
                <Clock className="w-3.5 h-3.5 text-blue-600" />
                <span>Scheduled Date & Time</span>
              </label>
              <input
                type="datetime-local"
                required
                value={dateTimeStr}
                onChange={e => setDateTimeStr(e.target.value)}
                className={`w-full p-2.5 rounded-xl border font-mono font-semibold focus:outline-none focus:border-blue-600 ${
                  isLight ? 'bg-slate-50 text-slate-900 border-slate-200' : 'bg-slate-950 text-slate-200 border-slate-800'
                }`}
              />
            </div>

            <div>
              <label className={`block mb-1 font-bold flex items-center space-x-1 ${isLight ? 'text-slate-700' : 'text-slate-400'}`}>
                <Calendar className="w-3.5 h-3.5 text-amber-500" />
                <span>Deadline *</span>
              </label>
              <input
                type="datetime-local"
                required
                value={deadlineStr}
                onChange={e => setDeadlineStr(e.target.value)}
                className={`w-full p-2.5 rounded-xl border font-mono font-semibold focus:outline-none focus:border-amber-500 ${
                  isLight ? 'bg-slate-50 text-slate-900 border-slate-200' : 'bg-slate-950 text-slate-200 border-slate-800'
                }`}
              />
            </div>
          </div>

          {/* Priority Selector */}
          <div>
            <label className={`block mb-1.5 font-bold flex items-center space-x-1 ${isLight ? 'text-slate-700' : 'text-slate-400'}`}>
              <Flag className="w-3.5 h-3.5 text-rose-500" />
              <span>Task Priority Level</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'urgent', label: 'Urgent', color: 'bg-rose-600 text-white' },
                { id: 'high', label: 'High', color: 'bg-amber-500 text-white' },
                { id: 'medium', label: 'Medium', color: 'bg-blue-600 text-white' },
                { id: 'low', label: 'Low', color: isLight ? 'bg-slate-200 text-slate-800 border-slate-300' : 'bg-slate-800 text-slate-400 border-slate-700' },
              ].map(p => (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => setPriority(p.id as PriorityLevel)}
                  className={`py-2 rounded-xl font-extrabold text-xs border transition ${
                    priority === p.id
                      ? `${p.color} shadow-md`
                      : isLight
                      ? 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200 hover:text-slate-900'
                      : 'bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-300'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Selector */}
          <div>
            <label className={`block mb-1.5 font-bold flex items-center space-x-1 ${isLight ? 'text-slate-700' : 'text-slate-400'}`}>
              <Tag className="w-3.5 h-3.5 text-teal-500" />
              <span>Task Category / Tag</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {(['Work', 'Personal', 'Health', 'Finance', 'Urgent', 'General'] as TaskCategory[]).map(cat => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition border ${
                    category === cat
                      ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                      : isLight
                      ? 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 flex space-x-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white font-extrabold rounded-2xl shadow-lg shadow-blue-600/30 transition flex items-center justify-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>{isSubmitting ? 'Saving Task...' : 'Add Task to Schedule'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className={`px-5 py-3 rounded-2xl font-bold transition ${
                isLight ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Cancel
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

