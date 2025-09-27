
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDesign, DesignTokens, defaultLightTokens, defaultDarkTokens } from '@/context/design-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';
import DashboardLayout from '../dashboard/layout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const ADMIN_PASSWORD = "Ashyas2710";

export default function AdminPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  
  const { theme } = useTheme();
  const { designTokens, updateTokens, resetTokens, loading } = useDesign();
  
  const [localTokens, setLocalTokens] = useState<DesignTokens | null>(null);

  useEffect(() => {
    const sessionAuth = sessionStorage.getItem('admin-auth');
    if (sessionAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
     if(!loading && designTokens) {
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
    if (localTokens) {
      setLocalTokens(prev => ({ ...prev!, [key]: value }));
    }
  };
  
  const handleSaveChanges = () => {
    if (localTokens) {
      updateTokens(localTokens);
      alert("Changes saved!");
    }
  };

  const handleReset = () => {
      resetTokens();
      const defaultTokens = theme === 'dark' ? defaultDarkTokens : defaultLightTokens;
      setLocalTokens(defaultTokens);
  };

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

  if (loading || !localTokens) {
    return (
        <DashboardLayout>
            <p>Loading design tokens...</p>
        </DashboardLayout>
    );
  }

  const colorTokens = Object.entries(localTokens).filter(([key]) => key.startsWith('--') && key !== '--radius');
  const otherTokens = Object.entries(localTokens).filter(([key]) => !key.startsWith('--') || key === '--radius');

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6" dir="rtl">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
                <h1 className="text-3xl font-bold font-headline">Design System Controller</h1>
                <p className="text-muted-foreground">Adjust the look and feel of the app in real-time.</p>
            </div>
            <div className="flex items-center gap-2">
                <Button onClick={handleSaveChanges} className="bg-accent text-accent-foreground hover:bg-accent/90">Save Changes</Button>
                <Button onClick={handleReset} variant="destructive">Reset</Button>
                <Button onClick={() => router.push('/dashboard')} variant="outline">Go to App</Button>
            </div>
        </div>
      
          <Tabs defaultValue="colors">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="colors">Colors</TabsTrigger>
              <TabsTrigger value="styles">Styles & Fonts</TabsTrigger>
            </TabsList>
            <TabsContent value="colors">
              <Card>
                <CardHeader>
                    <CardTitle>Color Palette</CardTitle>
                    <CardDescription>Click on the color swatch to open the picker.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {colorTokens.map(([key, value]) => (
                    <div key={key} className="flex items-center gap-4">
                       <div className="relative">
                         <Input
                           id={key}
                           type="color"
                           value={value}
                           onChange={(e) => handleTokenChange(key as keyof DesignTokens, e.target.value)}
                           className="p-0 w-12 h-12 border-none cursor-pointer appearance-none"
                           style={{ backgroundColor: value }}
                         />
                       </div>
                        <div className="flex-1">
                            <Label htmlFor={key} className="font-mono text-xs opacity-70">{key}</Label>
                            <Input
                            type="text"
                            value={value}
                            onChange={(e) => handleTokenChange(key as keyof DesignTokens, e.target.value)}
                            className="font-mono mt-1"
                            />
                        </div>
                    </div>
                    ))}
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="styles">
              <Card>
                 <CardHeader>
                    <CardTitle>Sizing, Borders & Fonts</CardTitle>
                    <CardDescription>Adjust radius and other style properties.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     {otherTokens.map(([key, value]) => (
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
                    <Card>
                      <CardHeader>
                        <CardTitle>Font Preview</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="font-headline text-3xl">Headline Font (تیتر)</p>
                        <p className="font-body text-base mt-2">This is the body font. (این فونت بدنه است.)</p>
                      </CardContent>
                    </Card>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
      </div>
    </DashboardLayout>
  );
}
