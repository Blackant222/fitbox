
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
  BellRing,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from '@/lib/utils';
import { FitBoxLogo } from '@/components/icons';
import { ThemeToggle } from '@/components/theme-toggle';
import { useUser } from '@/context/user-context';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user } = useUser();
  const { toast } = useToast();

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

  const handleEnableNotifications = async () => {
    if ('Notification' in window && 'serviceWorker' in navigator) {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        toast({
          title: "اعلان‌ها فعال شدند!",
          description: "شما اکنون اعلان‌های مربوط به تمرینات و برنامه‌ها را دریافت خواهید کرد.",
        });
        // In a real app, you would now get the subscription object and send it to your server
        // const registration = await navigator.serviceWorker.ready;
        // const subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: 'YOUR_VAPID_PUBLIC_KEY' });
        // console.log('Push Subscription:', subscription);
      } else {
        toast({
          title: "خطا در فعال‌سازی اعلان",
          description: "شما اجازه دسترسی به اعلان‌ها را ندادید.",
          variant: "destructive",
        })
      }
    } else {
       toast({
          title: "مرورگر پشتیبانی نمی‌کند",
          description: "مرورگر شما از اعلان‌ها پشتیبانی نمی‌کند.",
          variant: "destructive",
        })
    }
  };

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
                <Link href="/ash" className="p-2 rounded-full hover:bg-secondary">
                  <Settings className="h-5 w-5" />
                </Link>
                <Popover>
                  <PopoverTrigger asChild>
                    <button className="rounded-full">
                      <Avatar>
                          <AvatarImage src={user?.avatarUrl} />
                          <AvatarFallback>{user?.name ? getInitials(user.name) : <User />}</AvatarFallback>
                      </Avatar>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-60 mr-4">
                    <div className="grid gap-4">
                      <div className="space-y-2">
                        <h4 className="font-medium leading-none">{user?.name || "کاربر"}</h4>
                        <p className="text-sm text-muted-foreground">
                          {user?.email || "پروفایل شما"}
                        </p>
                      </div>
                      <Button variant="outline" onClick={handleEnableNotifications}>
                        <BellRing className="ml-2 h-4 w-4" />
                        فعال‌سازی اعلان‌ها
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>
            </div>
        </header>

      <main className="flex-1 p-4 sm:p-6 mb-20">{children}</main>

      {showNav && (
        <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center justify-center gap-2 p-2 rounded-full border bg-background/90 backdrop-blur-sm shadow-lg">
          {menuItems.map((item) => {
            const isActive = (item.href === '/dashboard' && pathname === '/dashboard') || (item.href !== '/dashboard' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center justify-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-all',
                  'w-20 h-14',
                  isActive
                    ? 'text-primary bg-primary/10 transform scale-110 -translate-y-2 shadow-md shadow-primary/20'
                    : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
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
