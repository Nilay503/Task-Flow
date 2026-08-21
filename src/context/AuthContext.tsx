import React, { createContext, useContext, useState } from 'react';
import type { User } from '../types/todo';
import { authAPI } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  authError: string | null;
  themeMode: 'dark' | 'light';
  toggleTheme: () => void;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>(() => {
    try {
      return (localStorage.getItem('rn_todo_theme') as 'dark' | 'light') || 'dark';
    } catch {
      return 'dark';
    }
  });

  const toggleTheme = () => {
    const nextTheme = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(nextTheme);
    try {
      localStorage.setItem('rn_todo_theme', nextTheme);
      if (nextTheme === 'light') {
        document.documentElement.classList.add('light');
      } else {
        document.documentElement.classList.remove('light');
      }
    } catch (e) {}
  };

  const [user, setUser] = useState<User | null>(() => {

    // Check localStorage if running in web/demo environment
    try {
      const savedUser = localStorage.getItem('rn_todo_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState<string | null>(() => {
    try {
      return localStorage.getItem('rn_todo_token') || null;
    } catch {
      return null;
    }
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const clearError = () => setAuthError(null);

  /**
   * Log in user with credentials
   */
  const login = async (email: string, pass: string): Promise<void> => {
    setIsLoading(true);
    setAuthError(null);
    try {
      const res = await authAPI.login(email, pass);
      setUser(res.user);
      setToken(res.token);
      try {
        localStorage.setItem('rn_todo_user', JSON.stringify(res.user));
        localStorage.setItem('rn_todo_token', res.token);
      } catch (e) {}
    } catch (err) {
      setAuthError((err as Error).message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Register a new user account
   */
  const register = async (name: string, email: string, pass: string): Promise<void> => {
    setIsLoading(true);
    setAuthError(null);
    try {
      const res = await authAPI.register(name, email, pass);
      setUser(res.user);
      setToken(res.token);
      try {
        localStorage.setItem('rn_todo_user', JSON.stringify(res.user));
        localStorage.setItem('rn_todo_token', res.token);
      } catch (e) {}
    } catch (err) {
      setAuthError((err as Error).message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Logout user & clear session storage
   */
  const logout = (): void => {
    setUser(null);
    setToken(null);
    setAuthError(null);
    try {
      localStorage.removeItem('rn_todo_user');
      localStorage.removeItem('rn_todo_token');
    } catch (e) {}
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        isLoading,
        authError,
        themeMode,
        toggleTheme,
        login,
        register,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>

  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
