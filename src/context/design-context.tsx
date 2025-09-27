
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
    '--background': '240 10% 96%',
    '--foreground': '240 10% 3.9%',
    '--card': '240 10% 98%',
    '--card-foreground': '240 10% 3.9%',
    '--popover': '240 10% 98%',
    '--popover-foreground': '240 10% 3.9%',
    '--primary': '0 0% 66.3%',
    '--primary-foreground': '0 0% 0%',
    '--secondary': '0 0% 90%',
    '--secondary-foreground': '240 10% 3.9%',
    '--muted': '0 0% 90%',
    '--muted-foreground': '240 3.8% 46.1%',
    '--accent': '0 0% 18%',
    '--accent-foreground': '0 0% 98%',
    '--destructive': '0 100% 41.8%',
    '--destructive-foreground': '0 0% 98%',
    '--border': '0 0% 88.2%',
    '--input': '0 0% 88.2%',
    '--ring': '0 0% 66.3%',
    '--radius': '0.5rem',
};

export const defaultDarkTokens: DesignTokens = {
    '--background': '0 0% 7.1%',
    '--foreground': '0 0% 98%',
    '--card': '0 0% 0%',
    '--card-foreground': '0 0% 98%',
    '--popover': '0 0% 0%',
    '--popover-foreground': '0 0% 98%',
    '--primary': '0 0% 66.3%',
    '--primary-foreground': '0 0% 0%',
    '--secondary': '0 0% 18%',
    '--secondary-foreground': '0 0% 98%',
    '--muted': '0 0% 18%',
    '--muted-foreground': '0 0% 62.8%',
    '--accent': '81 99% 51.6%',
    '--accent-foreground': '0 0% 7.1%',
    '--destructive': '0 100% 41.8%',
    '--destructive-foreground': '0 0% 98%',
    '--border': '0 0% 29%',
    '--input': '0 0% 29%',
    '--ring': '0 0% 66.3%',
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
    if (typeof window !== 'undefined' && !loading) {
        const root = document.documentElement;
        const isDark = root.classList.contains('dark');
        
        let styleString = '';

        const generateThemeString = (themePrefix: string, tokens: DesignTokens) => {
            let str = `${themePrefix} {`;
            Object.entries(tokens).forEach(([key, value]) => {
                str += `${key}: ${value};`;
            });
            str += '}';
            return str;
        }

        styleString += generateThemeString(':root', lightTokens);
        styleString += generateThemeString('.dark', darkTokens);
        
        let styleTag = document.head.querySelector('style[data-theme="dynamic"]');
        if (!styleTag) {
            styleTag = document.createElement('style');
            styleTag.setAttribute('data-theme', 'dynamic');
            document.head.appendChild(styleTag);
        }
        styleTag.innerHTML = styleString;
    }
  }, [lightTokens, darkTokens, loading]);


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
