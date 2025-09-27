
"use client";

import { useRouter } from 'next/navigation';
import { useUser } from '@/context/user-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function SummaryPage() {
  const router = useRouter();
  const { user, updateUser } = useUser();

  if (!user) {
    // Should not happen if flow is correct
    if (typeof window !== 'undefined') router.push('/onboarding');
    return null;
  }
  
  const handleFinish = () => {
    updateUser({ onboardingComplete: true });
    router.push('/dashboard');
  };
  
  const goalLabels: { [key: string]: string } = {
    'weight-loss': 'کاهش وزن',
    'muscle-gain': 'افزایش عضله',
    'general-fitness': 'تناسب اندام عمومی',
  };

  const activityLabels: { [key: string]: string } = {
    "1-2": "کم (۱-۲ روز در هفته)",
    "3-4": "متوسط (۳-۴ روز در هفته)",
    "5-7": "زیاد (۵-۷ روز در هفته)",
  };

  const genderLabels: { [key: string]: string } = {
    'male': 'مرد',
    'female': 'زن',
    'other': 'دیگر'
  }
  
  const restrictionLabels: { [key: string]: string } = {
    'vegetarian': 'گیاهخوار',
    'vegan': 'وگان',
    'gluten-free': 'بدون گلوتن',
    'dairy-free': 'بدون لبنیات',
    'keto': 'کتوژنیک',
  };

  return (
    <div className="text-center">
        <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
        <h1 className="text-3xl font-bold tracking-tight mb-2">شما آماده‌اید!</h1>
        <p className="text-muted-foreground mb-8">این خلاصه‌ای از پروفایل شماست. ما از این اطلاعات برای شخصی‌سازی تجربه شما استفاده خواهیم کرد.</p>
        
        <Card className="text-right bg-secondary">
            <CardHeader>
                <CardTitle>خلاصه پروفایل</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between"><span>نام:</span> <span className="font-semibold">{user.name}</span></div>
                <div className="flex justify-between"><span>هدف اصلی:</span> <span className="font-semibold">{goalLabels[user.primaryGoal || 'general-fitness']}</span></div>
                <div className="flex justify-between"><span>سطح فعالیت:</span> <span className="font-semibold">{activityLabels[user.activityLevel || '3-4']}</span></div>
                <div className="flex justify-between"><span>وزن:</span> <span className="font-semibold">{user.weight} کیلوگرم</span></div>
                <div className="flex justify-between"><span>قد:</span> <span className="font-semibold">{user.height} سانتی‌متر</span></div>
                <div className="flex justify-between"><span>سن:</span> <span className="font-semibold">{user.age}</span></div>
                <div className="flex justify-between"><span>جنسیت:</span> <span className="font-semibold">{genderLabels[user.gender || 'male']}</span></div>
                {user.dietaryRestrictions && user.dietaryRestrictions.length > 0 &&
                    <div className="flex justify-between"><span>محدودیت‌های غذایی:</span> <span className="font-semibold">{user.dietaryRestrictions.map(r => restrictionLabels[r] || r).join(', ')}</span></div>
                }
            </CardContent>
        </Card>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" onClick={handleFinish} className="bg-accent text-accent-foreground hover:bg-accent/90">بزن بریم!</Button>
            <Button size="lg" variant="outline" asChild>
                <Link href="/onboarding/goals">ویرایش پروفایل</Link>
            </Button>
        </div>
    </div>
  );
}
