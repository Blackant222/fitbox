
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Dumbbell,
  UtensilsCrossed,
  LayoutDashboard,
  Settings,
  Bell,
  User,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from '@/lib/utils';
import { FitBoxLogo } from '@/components/icons';
import { ThemeToggle } from '@/components/theme-toggle';
import { useUser } from '@/context/user-context';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user } = useUser();

  const menuItems = [
    {
      href: '/dashboard/workouts',
      label: 'تمرین',
      icon: Dumbbell,
    },
    {
      href: '/dashboard',
      label: 'خانه',
      icon: LayoutDashboard,
      isHome: true,
    },
    {
      href: '/dashboard/nutrition',
      label: 'تغذیه',
      icon: UtensilsCrossed,
    },
  ];

  const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }
  
  const showNav = pathname !== '/ash';

  return (
    <div className="flex flex-col min-h-screen bg-background" dir="rtl">
       <header className="sticky top-0 z-50 flex items-center justify-between w-full px-4 py-3 border-b bg-background/80 backdrop-blur-sm">
            <Link href="/dashboard" className="flex items-center gap-2">
                <FitBoxLogo className="h-8 w-8 text-primary" />
                <span className="font-bold text-xl tracking-tighter">
                    Zee<span className="text-primary">FitBox</span>
                </span>
            </Link>
            <div className="flex items-center gap-1">
                <ThemeToggle />
                 <button className="p-2 rounded-full hover:bg-secondary">
                  <Bell className="h-5 w-5" />
                </button>
                <button className="p-2 rounded-full hover:bg-secondary">
                  <Settings className="h-5 w-5" />
                </button>
                <Avatar>
                    <AvatarImage src={user?.avatarUrl} />
                    <AvatarFallback><User /></AvatarFallback>
                </Avatar>
            </div>
        </header>

      <main className="flex-1 p-4 sm:p-6 mb-20">{children}</main>

      {showNav && (
        <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center justify-center gap-2 p-2 rounded-full border bg-background/90 backdrop-blur-sm shadow-lg">
          {menuItems.map((item) => {
            const isActive = item.isHome
              ? pathname === '/dashboard'
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center justify-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-all',
                  'w-20 h-14', // Consistent sizing for all items
                  isActive
                    ? 'text-primary'
                    : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground',
                  item.isHome 
                    ? 'bg-primary/10 transform scale-110 -translate-y-2 shadow-md shadow-primary/20' 
                    : ''
                )}
              >
                <item.icon className="h-5 w-5" />
                <span className="text-xs">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      )}
    </div>
  );
}
