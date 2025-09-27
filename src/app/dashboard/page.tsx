
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dumbbell, Flame, Target, Zap, User } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/context/user-context";

const quickActions = [
    {
        title: "ثبت تمرین",
        description: "یک جلسه تمرین جدید ثبت کنید",
        icon: Dumbbell,
        href: "/dashboard/strength-training",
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
        href: "/dashboard/office-workouts",
      },
]

export default function DashboardPage() {
  const { user } = useUser();
  const userName = user?.name || 'کاربر';

  // These would be calculated based on stored user data
  const weeklyWorkouts = 4;
  const caloriesBurned = 1832;
  const targetWeight = 85;
  const weightDiff = 3;


  return (
    <div className="flex flex-col gap-6" dir="rtl">
      <Card className="bg-primary/10 border-primary/20">
          <CardHeader>
            <CardTitle>خوش آمدی، {userName}!</CardTitle>
            <CardDescription>فعالیت امروز خود را انتخاب کنید.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            {quickActions.map((action) => (
                <Link href={action.href} key={action.href} className="block">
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

      <Card>
        <CardHeader>
          <CardTitle>خلاصه هفتگی</CardTitle>
          <CardDescription>پیشرفت خود را در این هفته مرور کنید.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">تمرینات</CardTitle>
            <Dumbbell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weeklyWorkouts}</div>
            <p className="text-xs text-muted-foreground">۲+ نسبت به هفته قبل</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">کالری</CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{caloriesBurned.toLocaleString('fa-IR')}</div>
            <p className="text-xs text-muted-foreground">این هفته سوزانده شد</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">هدف</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{targetWeight} kg</div>
            <p className="text-xs text-muted-foreground">{weightDiff} کیلوگرم تا هدف</p>
          </CardContent>
        </Card>
        </CardContent>
      </Card>
    </div>
  );
}
