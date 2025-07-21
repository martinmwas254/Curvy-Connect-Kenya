
"use client";

import { useState, useEffect, useCallback, createContext, useContext } from 'react';
import { useRouter } from 'next/navigation';

export const USER_AUTH_TOKEN_KEY = 'cck-user-token';

export interface UserAuthContextType {
  isAuthenticated: boolean;
  login: (callback?: () => void) => void;
  logout: () => void;
  isLoading: boolean;
}

export const UserAuthContext = createContext<UserAuthContextType | null>(null);

export const UserAuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const token = localStorage.getItem(USER_AUTH_TOKEN_KEY);
      if (token === 'true') {
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error("Could not access localStorage:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback((callback?: () => void) => {
    try {
      localStorage.setItem(USER_AUTH_TOKEN_KEY, 'true');
    } catch (error) {
      console.error("Could not access localStorage:", error);
    }
    setIsAuthenticated(true);
    if (callback) callback();
  }, []);

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(USER_AUTH_TOKEN_KEY);
    } catch (error) {
      console.error("Could not access localStorage:", error);
    }
    setIsAuthenticated(false);
    router.push('/');
  }, [router]);
  
  const value: UserAuthContextType = { isAuthenticated, login, logout, isLoading };

  return <UserAuthContext.Provider value={value}>{children}</UserAuthContext.Provider>;
};


export const useUserAuth = () => {
  const context = useContext(UserAuthContext);
  if (context === null) {
    throw new Error('useUserAuth must be used within a UserAuthProvider');
  }
  return context;
};
