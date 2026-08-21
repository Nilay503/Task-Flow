import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type { Task, TaskFilterState, PriorityLevel, TaskCategory, SortOption } from '../types/todo';
import { tasksAPI } from '../services/api';
import { useAuth } from './AuthContext';
import { sortTasks } from '../utils/smartSort';

interface TaskContextType {
  tasks: Task[];
  filteredTasks: Task[];
  isLoading: boolean;
  filters: TaskFilterState;
  setSearchQuery: (query: string) => void;
  setCategoryFilter: (category: string) => void;
  setPriorityFilter: (priority: string) => void;
  setStatusFilter: (status: 'all' | 'pending' | 'completed') => void;
  setSortBy: (sortBy: SortOption) => void;
  addTask: (data: {
    title: string;
    description: string;
    dateTime: string;
    deadline: string;
    priority: PriorityLevel;
    category: TaskCategory;
  }) => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  stats: {
    total: number;
    pending: number;
    completed: number;
    urgentCount: number;
    completionRate: number;
  };
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { token, isAuthenticated } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [filters, setFilters] = useState<TaskFilterState>({
    searchQuery: '',
    category: 'All',
    priority: 'All',
    status: 'all',
    sortBy: 'smart',
  });

  // Fetch tasks on authentication
  useEffect(() => {
    if (isAuthenticated && token) {
      loadTasks();
    } else {
      setTasks([]);
    }
  }, [isAuthenticated, token]);

  const loadTasks = async () => {
    if (!token) return;
    setIsLoading(true);
    try {
      const data = await tasksAPI.fetchTasks(token);
      setTasks(data);
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const setSearchQuery = (query: string) => setFilters(prev => ({ ...prev, searchQuery: query }));
  const setCategoryFilter = (category: string) => setFilters(prev => ({ ...prev, category }));
  const setPriorityFilter = (priority: string) => setFilters(prev => ({ ...prev, priority }));
  const setStatusFilter = (status: 'all' | 'pending' | 'completed') => setFilters(prev => ({ ...prev, status }));
  const setSortBy = (sortBy: SortOption) => setFilters(prev => ({ ...prev, sortBy }));

  /**
   * Add a new task
   */
  const addTask = async (data: {
    title: string;
    description: string;
    dateTime: string;
    deadline: string;
    priority: PriorityLevel;
    category: TaskCategory;
  }) => {
    if (!token) return;
    const newTask = await tasksAPI.createTask(token, data);
    setTasks(prev => [newTask, ...prev]);
  };

  /**
   * Toggle task completion status
   */
  const toggleTask = async (id: string) => {
    if (!token) return;
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t))
    );
    await tasksAPI.toggleTask(token, id);
  };

  /**
   * Delete a task
   */
  const deleteTask = async (id: string) => {
    if (!token) return;
    setTasks(prev => prev.filter(t => t.id !== id));
    await tasksAPI.deleteTask(token, id);
  };

  /**
   * Filter and sort tasks dynamically
   */
  const filteredTasks = useMemo(() => {
    let result = tasks.filter(t => {
      // 1. Search Query Filter
      if (filters.searchQuery.trim()) {
        const query = filters.searchQuery.toLowerCase();
        const matchesTitle = t.title.toLowerCase().includes(query);
        const matchesDesc = t.description.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc) return false;
      }

      // 2. Category Filter
      if (filters.category !== 'All' && t.category !== filters.category) {
        return false;
      }

      // 3. Priority Filter
      if (filters.priority !== 'All' && t.priority !== filters.priority) {
        return false;
      }

      // 4. Status Filter
      if (filters.status === 'pending' && t.isCompleted) return false;
      if (filters.status === 'completed' && !t.isCompleted) return false;

      return true;
    });

    // 5. Apply Smart Mix Algorithm or selected sort strategy
    return sortTasks(result, filters.sortBy);
  }, [tasks, filters]);

  /**
   * Compute Productivity Stats
   */
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.isCompleted).length;
    const pending = total - completed;
    const urgentCount = tasks.filter(t => t.priority === 'urgent' && !t.isCompleted).length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, pending, completed, urgentCount, completionRate };
  }, [tasks]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        filteredTasks,
        isLoading,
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
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};
