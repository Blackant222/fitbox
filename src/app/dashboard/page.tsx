
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dumbbell, Flame, Target, Zap, User } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { FitBoxLogo } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";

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
  return (
    <div className="flex flex-col gap-6" dir="rtl">
        <header className="flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-2">
                <FitBoxLogo className="h-8 w-8 text-primary" />
                <span className="font-bold text-xl">
                    Zee <span className="text-primary">FitBox</span>
                </span>
            </Link>
            <div className="flex items-center gap-2">
                <ThemeToggle />
                <Avatar>
                    <AvatarImage src="https://picsum.photos/seed/1/100/100" />
                    <AvatarFallback><User /></AvatarFallback>
                </Avatar>
            </div>
        </header>
        
      <Card className="bg-primary/10 border-primary/20">
          <CardHeader>
            <CardTitle>خوش آمدید!</CardTitle>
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
            <div className="text-2xl font-bold">۴</div>
            <p className="text-xs text-muted-foreground">۲+ نسبت به هفته قبل</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">کالری</CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">۱,۸۳۲</div>
            <p className="text-xs text-muted-foreground">این هفته سوزانده شد</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">هدف</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">۸۵ kg</div>
            <p className="text-xs text-muted-foreground">۳ کیلوگرم تا هدف</p>
          </CardContent>
        </Card>
        </CardContent>
      </Card>
    </div>
  );
}
