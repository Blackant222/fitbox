
"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { z } from 'zod';
import { useLocalStorage } from '@/hooks/use-local-storage';

// Define the schema for our user profile
export const userProfileSchema = z.object({
  name: z.string().optional(),
  email: z.string().email().optional(),
  avatarUrl: z.string().url().optional(),
  
  primaryGoal: z.string().optional(),
  secondaryGoal: z.string().optional(),
  activityLevel: z.string().optional(),

  weight: z.number().optional(),
  height: z.number().optional(),
  age: z.number().optional(),
  gender: z.string().optional(),
  
  dietaryRestrictions: z.array(z.string()).optional(),
  foodPreferences: z.array(z.string()).optional(),

  healthConditions: z.array(z.string()).optional(),

  notificationPreferences: z.object({
    exercise: z.boolean().optional(),
    meals: z.boolean().optional(),
    challenges: z.boolean().optional(),
  }).optional(),

  onboardingComplete: z.boolean().default(false),
});

export type UserProfile = z.infer<typeof userProfileSchema>;

// Define the context type
interface UserContextType {
  user: UserProfile | null;
  updateUser: (data: Partial<UserProfile>) => void;
  loading: boolean;
}

// Create the context with a default value
const UserContext = createContext<UserContextType>({
  user: null,
  updateUser: () => {},
  loading: true,
});

// Create a provider component
export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useLocalStorage<UserProfile | null>('user-profile', null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // On initial load, check local storage.
    const storedUser = localStorage.getItem('user-profile');
    if (storedUser) {
      try {
        const parsedUser = userProfileSchema.parse(JSON.parse(storedUser));
        setUser(parsedUser);
      } catch (error) {
        console.error("Failed to parse user profile from local storage", error);
        setUser(null);
      }
    }
    setLoading(false);
  }, []); // Empty dependency array ensures this runs only once on mount

  const updateUser = (data: Partial<UserProfile>) => {
    const updatedUser = { ...user, ...data };
    // Ensure the updated object is valid before setting it
    try {
        const validatedUser = userProfileSchema.parse(updatedUser);
        setUser(validatedUser);
    } catch (error) {
        console.error("Failed to validate updated user profile:", error);
    }
  };

  return (
    <UserContext.Provider value={{ user, updateUser, loading }}>
      {children}
    </UserContext.Provider>
  );
};

// Create a custom hook for using the context
export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
