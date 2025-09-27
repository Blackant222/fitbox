
"use client";

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useUser } from '@/context/user-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useEffect } from 'react';

const conditions = [
  { id: 'hypertension', label: 'فشار خون بالا' },
  { id: 'diabetes', label: 'دیابت' },
  { id: 'asthma', label: 'آسم' },
  { id: 'none', label: 'هیچکدام' },
];

export default function HealthStatusPage() {
  const router = useRouter();
  const { user, updateUser } = useUser();
  const { register, handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      healthConditions: user?.healthConditions || [],
    },
  });

  const watchedConditions = watch('healthConditions');

  const handleCheckboxChange = (id: string, checked: boolean) => {
    let currentValues = [...watchedConditions];

    if (id === 'none') {
        currentValues = checked ? ['none'] : [];
    } else {
        currentValues = currentValues.filter(v => v !== 'none');
        if (checked) {
            currentValues.push(id);
        } else {
            currentValues = currentValues.filter(v => v !== id);
        }
    }
    setValue('healthConditions', currentValues, { shouldDirty: true });
  };
  
  const onSubmit = (data: { healthConditions: string[] }) => {
    updateUser(data);
    router.push('/onboarding/summary');
  };

  return (
    <div className="text-center">
        <h1 className="text-3xl font-bold font-headline mb-2">وضعیت سلامتی (اختیاری)</h1>
        <p className="text-muted-foreground mb-8">این به ما کمک می‌کند تا برنامه‌های ایمن و مؤثری برای شما تنظیم کنیم.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="text-right space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>شرایط پزشکی</CardTitle>
                    <CardDescription>لطفاً هر گونه شرایط پزشکی مرتبط را انتخاب کنید.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {conditions.map(item => (
                        <div key={item.id} className="flex items-center space-x-2 space-x-reverse">
                            <Checkbox 
                                id={item.id} 
                                onCheckedChange={(checked) => handleCheckboxChange(item.id, !!checked)}
                                checked={watchedConditions.includes(item.id)}
                            />
                            <Label htmlFor={item.id}>{item.label}</Label>
                        </div>
                    ))}
                </CardContent>
            </Card>

            <div className="flex justify-between">
                <Button type="button" variant="outline" onClick={() => router.back()}>قبلی</Button>
                <Button type="submit">بعدی</Button>
            </div>
             <Button type="button" variant="link" onClick={() => router.push('/onboarding/summary')}>
                رد کردن این مرحله
            </Button>
        </form>
    </div>
  );
}
