import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserType = 'labour' | 'employer' | 'admin' | null;

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: UserType;
  avatar?: string;
  verified: boolean;
}

interface AuthContextType {
  user: User | null;
  userType: UserType;
  isAuthenticated: boolean;
  login: (email: string, password: string, type: UserType) => void;
  logout: () => void;
  signup: (data: any, type: UserType) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string, type: UserType) => {
    // Mock login - in real app, this would call an API
    setUser({
      id: '1',
      name: type === 'labour' ? 'John Doe' : type === 'employer' ? 'ABC Construction Co.' : 'Admin User',
      email,
      phone: '+1 234-567-8900',
      type: type || 'labour',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      verified: true
    });
  };

  const signup = (data: any, type: UserType) => {
    setUser({
      id: '1',
      name: data.name || 'New User',
      email: data.email,
      phone: data.phone || '',
      type: type || 'labour',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.email}`,
      verified: false
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userType: user?.type || null,
        isAuthenticated: !!user,
        login,
        logout,
        signup
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
