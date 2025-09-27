
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Dumbbell,
  BookCopy,
  UtensilsCrossed,
  LayoutDashboard,
  Award,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { FitBoxLogo } from '@/components/icons';
import { ThemeToggle } from '@/components/theme-toggle';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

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

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-1 p-4 sm:p-6 mb-16">{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 z-40 flex justify-around border-t bg-background/95 p-2 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        {menuItems.map((item) => {
          const isActive = item.isHome
            ? pathname === '/dashboard'
            : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors w-16',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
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
