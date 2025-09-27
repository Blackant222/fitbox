
"use client";

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useUser } from '@/context/user-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { useState } from 'react';
import { Flame, Dumbbell, HeartPulse } from 'lucide-react';

const goals = [
  { id: 'weight-loss', label: 'کاهش وزن', icon: Flame },
  { id: 'muscle-gain', label: 'افزایش عضله', icon: Dumbbell },
  { id: 'general-fitness', label: 'تناسب اندام عمومی', icon: HeartPulse },
];

export default function GoalsPage() {
  const router = useRouter();
  const { user, updateUser } = useUser();
  const { register, handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      primaryGoal: user?.primaryGoal || 'general-fitness',
      secondaryGoal: user?.secondaryGoal || '',
      activityLevel: user?.activityLevel || '3-4',
    },
  });

  const activityLevelValue = watch('activityLevel');
  const activityLabels: { [key: string]: string } = {
    "1-2": "کم (۱-۲ روز در هفته)",
    "3-4": "متوسط (۳-۴ روز در هفته)",
    "5-7": "زیاد (۵-۷ روز در هفته)",
  }

  const onSubmit = (data: any) => {
    updateUser(data);
    router.push('/onboarding/personal-info');
  };

  return (
    <div className="text-center">
        <h1 className="text-3xl font-bold font-headline mb-2">اهداف تناسب اندام شما چیست؟</h1>
        <p className="text-muted-foreground mb-8">این به ما کمک می‌کند تا برنامه شما را شخصی‌سازی کنیم.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="text-right space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>هدف اصلی</CardTitle>
                    <CardDescription>مهم‌ترین چیزی که می‌خواهید به آن برسید را انتخاب کنید.</CardDescription>
                </CardHeader>
                <CardContent>
                    <RadioGroup
                        defaultValue={watch('primaryGoal')}
                        onValueChange={(value) => setValue('primaryGoal', value)}
                        className="grid grid-cols-1 md:grid-cols-3 gap-4"
                        dir="ltr"
                    >
                        {goals.map(goal => (
                            <Label
                                key={goal.id}
                                htmlFor={goal.id}
                                className={`flex flex-col items-center justify-center p-4 border rounded-lg cursor-pointer transition-colors ${watch('primaryGoal') === goal.id ? 'bg-primary/10 border-primary' : 'hover:bg-accent/50'}`}
                            >
                                <RadioGroupItem value={goal.id} id={goal.id} className="sr-only" />
                                <goal.icon className={`w-12 h-12 mb-2 ${watch('primaryGoal') === goal.id ? 'text-primary' : 'text-muted-foreground'}`} />
                                <span className="font-semibold">{goal.label}</span>
                            </Label>
                        ))}
                    </RadioGroup>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>هدف ثانویه (اختیاری)</CardTitle>
                </CardHeader>
                <CardContent>
                    <Input {...register('secondaryGoal')} placeholder="مثلا: افزایش استقامت، بهبود انعطاف‌پذیری" />
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>سطح فعالیت هفتگی</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className='space-y-4'>
                        <p className="text-center font-semibold">{activityLabels[activityLevelValue]}</p>
                        <RadioGroup
                            defaultValue={activityLevelValue}
                            onValueChange={(value) => setValue('activityLevel', value)}
                            className="grid grid-cols-3 gap-4"
                        >
                            <div>
                                <RadioGroupItem value="1-2" id="low" className="sr-only" />
                                <Label htmlFor="low" className={`block text-center p-2 border rounded-md cursor-pointer ${activityLevelValue === '1-2' ? 'bg-primary/10 border-primary' : ''}`}>کم</Label>
                            </div>
                            <div>
                                <RadioGroupItem value="3-4" id="medium" className="sr-only" />
                                <Label htmlFor="medium" className={`block text-center p-2 border rounded-md cursor-pointer ${activityLevelValue === '3-4' ? 'bg-primary/10 border-primary' : ''}`}>متوسط</Label>
                            </div>
                            <div>
                                <RadioGroupItem value="5-7" id="high" className="sr-only" />
                                <Label htmlFor="high" className={`block text-center p-2 border rounded-md cursor-pointer ${activityLevelValue === '5-7' ? 'bg-primary/10 border-primary' : ''}`}>زیاد</Label>
                            </div>
                        </RadioGroup>
                    </div>
                </CardContent>
            </Card>

            <div className="flex justify-between">
                <Button type="button" variant="outline" onClick={() => router.back()}>قبلی</Button>
                <Button type="submit">بعدی</Button>
            </div>
        </form>
    </div>
  );
}
