
"use client";

import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { useTheme } from 'next-themes';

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
  designTokens: DesignTokens | null;
  updateTokens: (newTokens: Partial<DesignTokens>) => void;
  resetTokens: () => void;
  loading: boolean;
}

// Default values for the tokens using HEX
export const defaultLightTokens: DesignTokens = {
    '--background': '#f0f0f0',
    '--foreground': '#09090b',
    '--card': '#fcfcfc',
    '--card-foreground': '#09090b',
    '--popover': '#fcfcfc',
    '--popover-foreground': '#09090b',
    '--primary': '#a9a9a9',
    '--primary-foreground': '#000000',
    '--secondary': '#e6e6e6',
    '--secondary-foreground': '#09090b',
    '--muted': '#e6e6e6',
    '--muted-foreground': '#71717a',
    '--accent': '#2e2e2e',
    '--accent-foreground': '#fafafa',
    '--destructive': '#d50000',
    '--destructive-foreground': '#fafafa',
    '--border': '#e1e1e1',
    '--input': '#e1e1e1',
    '--ring': '#a9a9a9',
    '--radius': '0.5rem',
};

export const defaultDarkTokens: DesignTokens = {
    '--background': '#121212',
    '--foreground': '#fafafa',
    '--card': '#000000',
    '--card-foreground': '#fafafa',
    '--popover': '#000000',
    '--popover-foreground': '#fafafa',
    '--primary': '#a9a9a9',
    '--primary-foreground': '#000000',
    '--secondary': '#2e2e2e',
    '--secondary-foreground': '#fafafa',
    '--muted': '#2e2e2e',
    '--muted-foreground': '#a1a1aa',
    '--accent': '#39ff14',
    '--accent-foreground': '#121212',
    '--destructive': '#d50000',
    '--destructive-foreground': '#fafafa',
    '--border': '#4a4a4a',
    '--input': '#4a4a4a',
    '--ring': '#a9a9a9',
    '--radius': '0.5rem',
};


const DesignContext = createContext<DesignContextType>({
  designTokens: null,
  updateTokens: () => {},
  resetTokens: () => {},
  loading: true,
});


// Create a provider component
export const DesignProvider = ({ children }: { children: React.ReactNode }) => {
  const [lightTokens, setLightTokens] = useLocalStorage<DesignTokens>('design-tokens-light', defaultLightTokens);
  const [darkTokens, setDarkTokens] = useLocalStorage<DesignTokens>('design-tokens-dark', defaultDarkTokens);
  const { theme, resolvedTheme } = useTheme();
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  const colorToHsl = (color: string): string => {
    if (!color) return '';
    if (color.startsWith('hsl')) return color;
    if (color.startsWith('#')) {
      let r = 0, g = 0, b = 0;
      if (color.length === 4) {
        r = parseInt(color[1] + color[1], 16);
        g = parseInt(color[2] + color[2], 16);
        b = parseInt(color[3] + color[3], 16);
      } else if (color.length === 7) {
        r = parseInt(color.substring(1, 3), 16);
        g = parseInt(color.substring(3, 5), 16);
        b = parseInt(color.substring(5, 7), 16);
      }

      r /= 255;
      g /= 255;
      b /= 255;
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      let h = 0, s = 0, l = (max + min) / 2;

      if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
          case r: h = (g - b) / d + (g < b ? 6 : 0); break;
          case g: h = (b - r) / d + 2; break;
          case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
      }
      return `${(h * 360).toFixed(0)} ${(s * 100).toFixed(1)}% ${(l * 100).toFixed(1)}%`;
    }
    return color; // Fallback
  };


  useEffect(() => {
    if (isClient) {
        const root = document.documentElement;
        
        let styleString = '';

        const generateThemeString = (themePrefix: string, tokens: DesignTokens) => {
            let str = `${themePrefix} {`;
            Object.entries(tokens).forEach(([key, value]) => {
                const finalValue = key.startsWith('--') && key !== '--radius' ? colorToHsl(value) : value;
                str += `${key}: ${finalValue};`;
            });
            str += '}';
            return str;
        }

        styleString += generateThemeString(':root, .light', lightTokens);
        styleString += generateThemeString('.dark', darkTokens);
        
        let styleTag = document.head.querySelector('style[data-theme="dynamic"]');
        if (!styleTag) {
            styleTag = document.createElement('style');
            styleTag.setAttribute('data-theme', 'dynamic');
            document.head.appendChild(styleTag);
        }
        styleTag.innerHTML = styleString;
    }
  }, [lightTokens, darkTokens, isClient]);


  const updateTokens = (newTokens: Partial<DesignTokens>) => {
    const activeTheme = resolvedTheme || theme;
    if (activeTheme === 'dark') {
      setDarkTokens(prev => ({ ...prev, ...newTokens }));
    } else {
      setLightTokens(prev => ({ ...prev, ...newTokens }));
    }
  };

  const resetTokens = () => {
    setLightTokens(defaultLightTokens);
    setDarkTokens(defaultDarkTokens);
  };
  
  const designTokens = useMemo(() => {
    if (!isClient) return null; // Don't provide tokens on server
    const activeTheme = resolvedTheme || theme;
    return activeTheme === 'dark' ? darkTokens : lightTokens;
  }, [isClient, resolvedTheme, theme, darkTokens, lightTokens]);

  return (
    <DesignContext.Provider value={{ designTokens, updateTokens, resetTokens, loading: !isClient }}>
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
