import React, { createContext, useState, useContext, useCallback } from 'react';

const AuthContext = createContext();

const DEFAULT_USERS = [
  { id: 1, email: 'user@example.com', password: 'password123', fullName: 'John Doe' },
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(DEFAULT_USERS);
  const [isLoading, setIsLoading] = useState(false);

  const register = useCallback((email, password, fullName) => {
    setIsLoading(true);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (users.some(u => u.email === email)) {
          setIsLoading(false);
          reject(new Error('Email đã được đăng ký'));
          return;
        }

        const newUser = {
          id: users.length + 1,
          email,
          password,
          fullName,
        };

        setUsers(prev => [...prev, newUser]);
        setUser(newUser);
        setIsLoading(false);
        resolve(newUser);
      }, 500);
    });
  }, [users]);

  const login = useCallback((email, password) => {
    setIsLoading(true);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const foundUser = users.find(u => u.email === email && u.password === password);
        if (!foundUser) {
          setIsLoading(false);
          reject(new Error('Email hoặc mật khẩu không chính xác'));
          return;
        }

        setUser(foundUser);
        setIsLoading(false);
        resolve(foundUser);
      }, 500);
    });
  }, [users]);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = {
    user,
    isLoading,
    register,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
