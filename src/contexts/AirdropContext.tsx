'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AirdropEligibility } from '@/lib/types';
import { useAuth } from './AuthContext';

interface AirdropContextType {
  eligibility: AirdropEligibility | null;
  totalPoints: number;
  estimatedReward: number;
  isEligible: boolean;
  trackInteraction: (type: 'view_product' | 'add_to_cart' | 'complete_order' | 'leave_review', productId?: string, orderId?: string) => void;
  getPointsForAction: (type: string) => number;
}

const AirdropContext = createContext<AirdropContextType | undefined>(undefined);

// Points system for different actions
const POINTS_SYSTEM = {
  view_product: 10,
  add_to_cart: 25,
  complete_order: 100,
  leave_review: 50,
};

// SQT token value per point
const SQT_PER_POINT = 10;

export function AirdropProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [eligibility, setEligibility] = useState<AirdropEligibility | null>(null);

  useEffect(() => {
    const initializeEligibility = () => {
      if (user) {
        const newEligibility: AirdropEligibility = {
          userId: user.id,
          interactions: [],
          totalPoints: 0,
          isEligible: false,
          estimatedReward: 0,
        };
        setEligibility(newEligibility);
        if (typeof window !== 'undefined') {
          localStorage.setItem(`square-airdrop-${user.id}`, JSON.stringify(newEligibility));
        }
      }
    };

    if (user) {
      // Load airdrop eligibility from localStorage
      if (typeof window !== 'undefined') {
        const storedEligibility = localStorage.getItem(`square-airdrop-${user.id}`);
        if (storedEligibility) {
          try {
            const parsed = JSON.parse(storedEligibility);
            // Convert date strings back to Date objects
            const eligibilityWithDates = {
              ...parsed,
              interactions: parsed.interactions.map((interaction: { timestamp?: string; type?: string; productId?: string; orderId?: string; points?: number; [key: string]: unknown }) => ({
                ...interaction,
                timestamp: new Date(interaction.timestamp || Date.now()),
              })),
            };
            setEligibility(eligibilityWithDates);
          } catch (error) {
            console.error('Error parsing stored airdrop data:', error);
            // Initialize new eligibility record
            initializeEligibility();
          }
        } else {
          initializeEligibility();
        }
      }
    } else {
      setEligibility(null);
    }
  }, [user]);

  const getPointsForAction = (type: string): number => {
    return POINTS_SYSTEM[type as keyof typeof POINTS_SYSTEM] || 0;
  };

  const trackInteraction = (type: 'view_product' | 'add_to_cart' | 'complete_order' | 'leave_review', productId?: string, orderId?: string) => {
    if (!user || !eligibility) return;

    const points = getPointsForAction(type);
    const newInteraction = {
      type,
      productId,
      orderId,
      points,
      timestamp: new Date(),
    };

    const updatedEligibility: AirdropEligibility = {
      ...eligibility,
      interactions: [...eligibility.interactions, newInteraction],
      totalPoints: eligibility.totalPoints + points,
      isEligible: true, // User becomes eligible after any interaction
      estimatedReward: (eligibility.totalPoints + points) * SQT_PER_POINT,
    };

    setEligibility(updatedEligibility);
    if (typeof window !== 'undefined') {
      localStorage.setItem(`square-airdrop-${user.id}`, JSON.stringify(updatedEligibility));
    }
  };

  const value: AirdropContextType = {
    eligibility,
    totalPoints: eligibility?.totalPoints || 0,
    estimatedReward: eligibility?.estimatedReward || 0,
    isEligible: eligibility?.isEligible || false,
    trackInteraction,
    getPointsForAction,
  };

  return (
    <AirdropContext.Provider value={value}>
      {children}
    </AirdropContext.Provider>
  );
}

export function useAirdrop() {
  const context = useContext(AirdropContext);
  if (context === undefined) {
    throw new Error('useAirdrop must be used within an AirdropProvider');
  }
  return context;
}
