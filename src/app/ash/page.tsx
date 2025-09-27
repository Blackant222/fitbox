
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDesign, DesignTokens, defaultLightTokens, defaultDarkTokens } from '@/context/design-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';

const ADMIN_PASSWORD = "Ashyas2710";

export default function AdminPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  
  const { theme } = useTheme();
  const { designTokens, updateTokens, resetTokens, loading } = useDesign();
  const [localTokens, setLocalTokens] = useState<DesignTokens>(theme === 'dark' ? defaultDarkTokens : defaultLightTokens);

  useEffect(() => {
    const sessionAuth = sessionStorage.getItem('admin-auth');
    if (sessionAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
     if(!loading) {
        setLocalTokens(designTokens);
     }
  }, [loading, designTokens, theme]);


  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem('admin-auth', 'true');
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password');
    }
  };

  const handleTokenChange = (key: keyof DesignTokens, value: string) => {
    const newTokens = { ...localTokens, [key]: value };
    setLocalTokens(newTokens);
    updateTokens({ [key]: value });
  };
  
  const handleReset = () => {
      resetTokens();
      setLocalTokens(theme === 'dark' ? defaultDarkTokens : defaultLightTokens);
  }

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Admin Access</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full">Login</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Design System Controller</h1>
        <div className="flex gap-4">
            <Button onClick={handleReset} variant="destructive">Reset to Defaults</Button>
            <Button onClick={() => router.push('/dashboard')}>Go to App</Button>
        </div>
      </div>
      
      {loading ? (
          <p>Loading design tokens...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(localTokens).map(([key, value]) => (
            <div key={key} className="space-y-2">
                <Label htmlFor={key} className="font-mono text-xs">{key}</Label>
                <Input
                id={key}
                type="text"
                value={value}
                onChange={(e) => handleTokenChange(key as keyof DesignTokens, e.target.value)}
                />
            </div>
            ))}
        </div>
      )}
    </div>
  );
}
