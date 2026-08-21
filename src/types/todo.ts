/**
 * TypeScript Type Definitions for React Native To-Do Application
 * Contains data contracts for Tasks, Priorities, Categories, User Authentication, and API Responses.
 */

// Priority levels for tasks with color association
export type PriorityLevel = 'low' | 'medium' | 'high' | 'urgent';

// Pre-defined categories for task organization
export type TaskCategory = 'Work' | 'Personal' | 'Health' | 'Finance' | 'Urgent' | 'General';

// Sort strategies available in the app
export type SortOption = 'smart' | 'deadline' | 'priority' | 'dateTime' | 'created';

/**
 * Task Data Model
 */
export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  dateTime: string; // ISO String format
  deadline: string; // ISO String format
  priority: PriorityLevel;
  category: TaskCategory;
  isCompleted: boolean;
  createdAt: string; // ISO String format
  updatedAt?: string;
  urgencyScore?: number; // Calculated by Smart Mix Sorting Algorithm
}

/**
 * User Profile Data Model
 */
export interface User {
  id: string;
  email: string;
  name: string;
  token?: string;
  createdAt?: string;
}

/**
 * Auth Credentials Payload
 */
export interface AuthResponse {
  user: User;
  token: string;
}

/**
 * Task Filter Options State
 */
export interface TaskFilterState {
  searchQuery: string;
  category: string; // 'All' or specific category
  priority: string; // 'All' or specific priority
  status: 'all' | 'pending' | 'completed';
  sortBy: SortOption;
}
