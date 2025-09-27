
"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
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
        <div className="text-center md:text-right">
            <h1 className="text-3xl font-bold">خوش آمدی، {userName}!</h1>
            <p className="text-muted-foreground">فعالیت امروز خود را انتخاب کنید.</p>
        </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action) => (
            <Link href={action.href} key={action.title} className="block">
                <Card className="hover:bg-secondary/50 transition-colors h-full flex flex-col justify-center text-center p-6">
                    <action.icon className="w-10 h-10 text-primary mx-auto mb-3" />
                    <CardTitle className="text-lg">{action.title}</CardTitle>
                    <CardDescription>{action.description}</CardDescription>
                </Card>
            </Link>
        ))}
      </div>
      <div className="text-center p-8 border-2 border-dashed rounded-lg">
          <h2 className="text-xl font-semibold">خلاصه هفتگی</h2>
          <p className="text-muted-foreground mt-2">هنوز داده‌ای برای نمایش وجود ندارد. با ثبت تمرینات و وعده‌های غذایی شروع کنید!</p>
      </div>
    </div>
  );
}
