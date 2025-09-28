'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Seller } from '@/lib/types';

interface AuthContextType {
  user: User | Seller | null;
  isAuthenticated: boolean;
  isSeller: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  loginWithInvite: (inviteCode: string, userData: Partial<User & { businessName?: string; businessDescription?: string }>) => Promise<boolean>;
  logout: () => void;
  switchToCustomer: () => void;
  switchToSeller: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock invite codes for demo
const VALID_INVITE_CODES = [
  'TECH2023',
  'FASHION2023', 
  'HOME2023',
  'DEMO2024',
  'BETA2024'
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | Seller | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user data on mount
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem('square-user');
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (error) {
          console.error('Error parsing stored user data:', error);
          localStorage.removeItem('square-user');
        }
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Mock login - in real app, this would be an API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // For demo purposes, accept any email/password combination
    const mockUser: User = {
      id: 'customer-' + Date.now(),
      name: email.split('@')[0],
      email,
      role: 'customer',
      isInvited: false,
      createdAt: new Date(),
      lastActive: new Date(),
    };
    
    setUser(mockUser);
    if (typeof window !== 'undefined') {
      localStorage.setItem('square-user', JSON.stringify(mockUser));
    }
    setIsLoading(false);
    return true;
  };

  const loginWithInvite = async (inviteCode: string, userData: Partial<User & { businessName?: string; businessDescription?: string }>): Promise<boolean> => {
    setIsLoading(true);
    
    // Check if invite code is valid
    if (!VALID_INVITE_CODES.includes(inviteCode)) {
      setIsLoading(false);
      return false;
    }
    
    // Mock invite login - in real app, this would be an API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockSeller: Seller = {
      id: 'seller-' + Date.now(),
      name: userData.name || 'New Seller',
      email: userData.email || 'seller@example.com',
      businessName: userData.businessName || 'New Business',
      businessDescription: userData.businessDescription || 'A new business on Square',
      rating: 0,
      totalSales: 0,
      totalProducts: 0,
      isVerified: false,
      joinDate: new Date(),
      role: 'seller',
      isInvited: true,
      inviteCode,
      createdAt: new Date(),
      lastActive: new Date(),
    };
    
    setUser(mockSeller);
    if (typeof window !== 'undefined') {
      localStorage.setItem('square-user', JSON.stringify(mockSeller));
    }
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('square-user');
    }
  };

  const switchToCustomer = () => {
    if (user && user.role === 'seller') {
      const customerUser: User = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: 'customer',
        isInvited: user.isInvited,
        createdAt: user.createdAt,
        lastActive: new Date(),
      };
      setUser(customerUser);
      if (typeof window !== 'undefined') {
        localStorage.setItem('square-user', JSON.stringify(customerUser));
      }
    }
  };

  const switchToSeller = () => {
    if (user && user.role === 'customer' && user.isInvited) {
      const sellerUser: Seller = {
        id: user.id,
        name: user.name,
        email: user.email,
        businessName: 'My Business',
        businessDescription: 'A business on Square',
        rating: 0,
        totalSales: 0,
        totalProducts: 0,
        isVerified: false,
        joinDate: new Date(),
        role: 'seller',
        isInvited: true,
        inviteCode: 'DEMO2024',
        createdAt: user.createdAt,
        lastActive: new Date(),
      };
      setUser(sellerUser);
      if (typeof window !== 'undefined') {
        localStorage.setItem('square-user', JSON.stringify(sellerUser));
      }
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isSeller: user?.role === 'seller',
    isLoading,
    login,
    loginWithInvite,
    logout,
    switchToCustomer,
    switchToSeller,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
