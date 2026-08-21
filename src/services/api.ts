import type { User, Task, PriorityLevel, TaskCategory } from '../types/todo';

const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Local Storage Fallback Data Store for standalone demo mode
 */
let mockUsers: User[] = [
  {
    id: 'user-demo-1',
    name: 'Alex Johnson',
    email: 'demo@example.com',
    createdAt: new Date().toISOString(),
  },
];

let mockTasks: Task[] = [
  {
    id: 'task-1',
    userId: 'user-demo-1',
    title: 'Complete Mobile App Architecture Review',
    description: 'Review TypeScript navigation structure, auth flow, and state management pattern.',
    dateTime: new Date(Date.now() + 3600000 * 2).toISOString(), // In 2 hours
    deadline: new Date(Date.now() + 3600000 * 5).toISOString(), // Due in 5 hours
    priority: 'urgent',
    category: 'Work',
    isCompleted: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'task-2',
    userId: 'user-demo-1',
    title: 'Grocery & Organic Meal Prep Shopping',
    description: 'Buy fresh greens, almond milk, berries, and coffee beans.',
    dateTime: new Date(Date.now() + 3600000 * 8).toISOString(),
    deadline: new Date(Date.now() + 3600000 * 24).toISOString(), // Due tomorrow
    priority: 'high',
    category: 'Health',
    isCompleted: false,
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
  {
    id: 'task-3',
    userId: 'user-demo-1',
    title: 'Quarterly Financial Tax Review',
    description: 'Download bank statements and calculate estimated quarterly tax payments.',
    dateTime: new Date(Date.now() + 3600000 * 48).toISOString(),
    deadline: new Date(Date.now() + 3600000 * 72).toISOString(), // Due in 3 days
    priority: 'medium',
    category: 'Finance',
    isCompleted: true,
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
  {
    id: 'task-4',
    userId: 'user-demo-1',
    title: 'Evening 5K Run & Core Workout',
    description: 'Interval running outdoors followed by stretching.',
    dateTime: new Date(Date.now() + 3600000 * 12).toISOString(),
    deadline: new Date(Date.now() + 3600000 * 18).toISOString(),
    priority: 'low',
    category: 'Personal',
    isCompleted: false,
    createdAt: new Date().toISOString(),
  },
];

/**
 * Authentication API Service
 */
export const authAPI = {
  register: async (name: string, email: string, password: string): Promise<{ user: User; token: string }> => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Registration failed');
      }
      return await response.json();
    } catch (e) {
      console.warn('[API Service] Backend API offline. Using fallback registration handler.');
      const existing = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (existing) {
        throw new Error('User with this email already exists.');
      }
      const newUser: User = {
        id: `user-${Date.now()}`,
        name,
        email: email.toLowerCase(),
        createdAt: new Date().toISOString(),
      };
      mockUsers.push(newUser);
      return { user: newUser, token: `mock-jwt-token-${newUser.id}` };
    }
  },

  login: async (email: string, password: string): Promise<{ user: User; token: string }> => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Login failed');
      }
      return await response.json();
    } catch (e) {
      console.warn('[API Service] Backend API offline. Using fallback login handler.');
      const user = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (!user && email !== 'demo@example.com') {
        throw new Error('Invalid email or password credentials.');
      }
      const activeUser = user || mockUsers[0];
      return { user: activeUser, token: `mock-jwt-token-${activeUser.id}` };
    }
  },
};

/**
 * Tasks API Service
 */
export const tasksAPI = {
  fetchTasks: async (token: string): Promise<Task[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error('Failed to fetch tasks');
      return await response.json();
    } catch (e) {
      console.warn('[API Service] Backend API offline. Loading tasks from local store.');
      return [...mockTasks];
    }
  },

  createTask: async (
    token: string,
    taskData: {
      title: string;
      description: string;
      dateTime: string;
      deadline: string;
      priority: PriorityLevel;
      category: TaskCategory;
    }
  ): Promise<Task> => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(taskData),
      });
      if (!response.ok) throw new Error('Failed to create task');
      return await response.json();
    } catch (e) {
      console.warn('[API Service] Backend API offline. Creating task in local store.');
      const newTask: Task = {
        id: `task-${Date.now()}`,
        userId: 'user-demo-1',
        title: taskData.title,
        description: taskData.description,
        dateTime: taskData.dateTime,
        deadline: taskData.deadline,
        priority: taskData.priority,
        category: taskData.category,
        isCompleted: false,
        createdAt: new Date().toISOString(),
      };
      mockTasks.unshift(newTask);
      return newTask;
    }
  },

  toggleTask: async (token: string, taskId: string): Promise<{ id: string; isCompleted: boolean }> => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${taskId}/toggle`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error('Failed to toggle task status');
      return await response.json();
    } catch (e) {
      mockTasks = mockTasks.map(t => (t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t));
      const target = mockTasks.find(t => t.id === taskId);
      return { id: taskId, isCompleted: target ? target.isCompleted : false };
    }
  },

  deleteTask: async (token: string, taskId: string): Promise<void> => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error('Failed to delete task');
    } catch (e) {
      mockTasks = mockTasks.filter(t => t.id !== taskId);
    }
  },
};
