
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dumbbell, Target, Flame, Zap } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/context/user-context";

const quickActions = [
    {
        title: "ثبت تمرین",
        description: "یک جلسه تمرین جدید ثبت کنید",
        icon: Dumbbell,
        href: "/dashboard/workouts",
      },
      {
        title: "چالش‌ها",
        description: "به یک چالش ۳۰ روزه بپیوندید",
        icon: Target,
        href: "/dashboard/challenges",
      },
      {
        title: "وعده‌های غذایی",
        description: "برنامه غذایی خود را مشاهده کنید",
        icon: Flame,
        href: "/dashboard/nutrition",
      },
      {
        title: "ورزش سریع",
        description: "یک ورزش کوتاه پشت میزی انجام دهید",
        icon: Zap,
        href: "/dashboard/workouts",
      },
]

export default function DashboardPage() {
  const { user } = useUser();
  const userName = user?.name || 'کاربر';

  return (
    <div className="flex flex-col gap-6" dir="rtl">
      <Card className="bg-primary/10 border-primary/20">
          <CardHeader>
            <CardTitle>خوش آمدی، {userName}!</CardTitle>
            <CardDescription>فعالیت امروز خود را انتخاب کنید.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            {quickActions.map((action) => (
                <Link href={action.href} key={action.title} className="block">
                    <Card className="hover:bg-accent transition-colors h-full">
                        <CardHeader className="flex flex-row items-center gap-3 space-y-0 p-4">
                           <action.icon className="w-8 h-8 text-primary" />
                           <div>
                                <CardTitle className="text-base">{action.title}</CardTitle>
                           </div>
                        </CardHeader>
                    </Card>
                </Link>
            ))}
          </CardContent>
        </Card>
    </div>
  );
}
