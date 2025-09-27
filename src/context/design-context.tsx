
"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';

// Define the shape of our design tokens
export interface DesignTokens {
  [key: string]: string;
  '--background': string;
  '--foreground': string;
  '--card': string;
  '--card-foreground': string;
  '--popover': string;
  '--popover-foreground': string;
  '--primary': string;
  '--primary-foreground': string;
  '--secondary': string;
  '--secondary-foreground': string;
  '--muted': string;
  '--muted-foreground': string;
  '--accent': string;
  '--accent-foreground': string;
  '--destructive': string;
  '--destructive-foreground': string;
  '--border': string;
  '--input': string;
  '--ring': string;
  '--radius': string;
}

// Define the context type
interface DesignContextType {
  designTokens: DesignTokens;
  updateTokens: (newTokens: Partial<DesignTokens>) => void;
  resetTokens: () => void;
  loading: boolean;
}

// Default values for the tokens
export const defaultLightTokens: DesignTokens = {
    '--background': '#F5F5F7',
    '--foreground': '#09090B',
    '--card': '#FAFAFA',
    '--card-foreground': '#09090B',
    '--popover': '#FAFAFA',
    '--popover-foreground': '#09090B',
    '--primary': '#A9A9A9',
    '--primary-foreground': '#000000',
    '--secondary': '#E5E5E5',
    '--secondary-foreground': '#09090B',
    '--muted': '#E5E5E5',
    '--muted-foreground': '#71717A',
    '--accent': '#2E2E2E',
    '--accent-foreground': '#FAFAFA',
    '--destructive': '#D50000',
    '--destructive-foreground': '#FAFAFA',
    '--border': '#E1E1E1',
    '--input': '#E1E1E1',
    '--ring': '#A9A9A9',
    '--radius': '0.5rem',
};

export const defaultDarkTokens: DesignTokens = {
    '--background': '#121212',
    '--foreground': '#FAFAFA',
    '--card': '#000000',
    '--card-foreground': '#FAFAFA',
    '--popover': '#000000',
    '--popover-foreground': '#FAFAFA',
    '--primary': '#A9A9A9',
    '--primary-foreground': '#000000',
    '--secondary': '#2E2E2E',
    '--secondary-foreground': '#FAFAFA',
    '--muted': '#2E2E2E',
    '--muted-foreground': '#A1A1AA',
    '--accent': '#39FF14',
    '--accent-foreground': '#121212',
    '--destructive': '#D50000',
    '--destructive-foreground': '#FAFAFA',
    '--border': '#4A4A4A',
    '--input': '#4A4A4A',
    '--ring': '#A9A9A9',
    '--radius': '0.5rem',
};


const DesignContext = createContext<DesignContextType>({
  designTokens: defaultDarkTokens,
  updateTokens: () => {},
  resetTokens: () => {},
  loading: true,
});


// Create a provider component
export const DesignProvider = ({ children }: { children: React.ReactNode }) => {
  const [lightTokens, setLightTokens] = useLocalStorage<DesignTokens>('design-tokens-light', defaultLightTokens);
  const [darkTokens, setDarkTokens] = useLocalStorage<DesignTokens>('design-tokens-dark', defaultDarkTokens);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
        const root = document.documentElement;
        
        let styleString = ':root {';
        Object.entries(lightTokens).forEach(([key, value]) => {
            styleString += `${key}: ${value};`;
        });
        styleString += '}';

        styleString += '.dark {';
        Object.entries(darkTokens).forEach(([key, value]) => {
            styleString += `${key}: ${value};`;
        });
        styleString += '}';

        let styleTag = document.querySelector('style[data-theme="dynamic"]');
        if (!styleTag) {
            styleTag = document.createElement('style');
            styleTag.setAttribute('data-theme', 'dynamic');
            document.head.appendChild(styleTag);
        }
        styleTag.innerHTML = styleString;
    }
}, [lightTokens, darkTokens]);


  const updateTokens = (newTokens: Partial<DesignTokens>) => {
    const theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    if (theme === 'dark') {
      setDarkTokens({ ...darkTokens, ...newTokens });
    } else {
      setLightTokens({ ...lightTokens, ...newTokens });
    }
  };

  const resetTokens = () => {
    setLightTokens(defaultLightTokens);
    setDarkTokens(defaultDarkTokens);
  };
  
  const getActiveTokens = () => {
      if (typeof window !== 'undefined' && document.documentElement.classList.contains('dark')) {
          return darkTokens;
      }
      return lightTokens;
  }

  return (
    <DesignContext.Provider value={{ designTokens: getActiveTokens(), updateTokens, resetTokens, loading }}>
      {children}
    </DesignContext.Provider>
  );
};

// Create a custom hook for using the context
export const useDesign = () => {
  const context = useContext(DesignContext);
  if (context === undefined) {
    throw new Error('useDesign must be used within a DesignProvider');
  }
  return context;
};
