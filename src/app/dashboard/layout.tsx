
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Dumbbell,
  BookCopy,
  UtensilsCrossed,
  LayoutDashboard,
  Award,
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
      href: '/dashboard/strength-training',
      label: 'تمرین',
      icon: Dumbbell,
    },
    {
      href: '/dashboard/office-workouts',
      label: 'پشت میز',
      icon: BookCopy,
    },
    {
      href: '/dashboard',
      label: 'خانه',
      icon: LayoutDashboard,
      isHome: true,
    },
    {
      href: '/dashboard/challenges',
      label: 'چالش‌ها',
      icon: Award,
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

  return (
    <div className="flex flex-col min-h-screen bg-background" dir="rtl">
       <header className="sticky top-0 z-50 flex items-center justify-between w-full px-4 py-3 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <Link href="/dashboard" className="flex items-center gap-2">
                <FitBoxLogo className="h-8 w-8 text-primary" />
                <span className="font-bold text-xl">
                    Zee <span className="text-primary">FitBox</span>
                </span>
            </Link>
            <div className="flex items-center gap-2">
                <ThemeToggle />
                 <button className="p-2 rounded-full hover:bg-accent">
                  <Bell className="h-5 w-5" />
                </button>
                <button className="p-2 rounded-full hover:bg-accent">
                  <Settings className="h-5 w-5" />
                </button>
                <Avatar>
                    <AvatarImage src={user?.avatarUrl} />
                    <AvatarFallback><User /></AvatarFallback>
                </Avatar>
            </div>
        </header>

      <main className="flex-1 p-4 sm:p-6 mb-20">{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 z-40 flex justify-around p-2 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        {menuItems.map((item) => {
          const isActive = item.isHome
            ? pathname === '/dashboard'
            : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-all w-16 h-16',
                isActive
                  ? 'text-primary scale-110'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                 item.isHome ? 'bg-primary/10 rounded-full transform -translate-y-4 shadow-lg' : ''
              )}
            >
              <item.icon className="h-6 w-6" />
              <span className="text-xs">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
