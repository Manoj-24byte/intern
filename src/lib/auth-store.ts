
"use client";

import { useState, useEffect } from 'react';

export interface User {
  username: string;
}

export const useAuthStore = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('corpconnect_session');
    if (stored) {
      setCurrentUser(JSON.parse(stored));
    }
    setIsLoading(false);
  }, []);

  const login = (username: string) => {
    const user = { username };
    localStorage.setItem('corpconnect_session', JSON.stringify(user));
    setCurrentUser(user);
  };

  const logout = () => {
    localStorage.removeItem('corpconnect_session');
    setCurrentUser(null);
  };

  const register = (username: string, password: string) => {
    // In a real app, this would call an API. Here we store in localStorage mock database
    const users = JSON.parse(localStorage.getItem('corpconnect_users') || '[]');
    if (users.find((u: any) => u.username === username)) {
      throw new Error("User already exists");
    }
    users.push({ username, password });
    localStorage.setItem('corpconnect_users', JSON.stringify(users));
  };

  return { currentUser, isLoading, login, logout, register };
};
