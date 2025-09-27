
"use client";

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useUser } from '@/context/user-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function PersonalInfoPage() {
  const router = useRouter();
  const { user, updateUser } = useUser();
  const { register, handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      name: user?.name || '',
      weight: user?.weight || 70,
      height: user?.height || 175,
      age: user?.age || 30,
      gender: user?.gender || 'male',
    },
  });

  const onSubmit = (data: any) => {
    // React Hook Form gives strings, convert to numbers
    const numericData = {
        name: data.name,
        weight: Number(data.weight),
        height: Number(data.height),
        age: Number(data.age),
        gender: data.gender
    };
    updateUser(numericData);
    router.push('/onboarding/dietary-preferences');
  };

  return (
    <div className="text-center">
        <h1 className="text-3xl font-bold font-headline mb-2">کمی درباره خودتان بگویید</h1>
        <p className="text-muted-foreground mb-8">این اطلاعات برای محاسبه معیارهای کلیدی مانند نیاز کالری روزانه شما ضروری است.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="text-right space-y-6">
            <Card>
                <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="name">نام</Label>
                        <Input id="name" type="text" {...register('name')} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="weight">وزن (کیلوگرم)</Label>
                        <Input id="weight" type="number" {...register('weight')} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="height">قد (سانتی‌متر)</Label>
                        <Input id="height" type="number" {...register('height')} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="age">سن</Label>
                        <Input id="age" type="number" {...register('age')} />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <Label>جنسیت</Label>
                         <RadioGroup
                            defaultValue={watch('gender')}
                            onValueChange={(value) => setValue('gender', value)}
                            className="flex gap-4 pt-2"
                        >
                            <div className="flex items-center space-x-2 space-x-reverse">
                                <RadioGroupItem value="male" id="male" />
                                <Label htmlFor="male">مرد</Label>
                            </div>
                            <div className="flex items-center space-x-2 space-x-reverse">
                                <RadioGroupItem value="female" id="female" />
                                <Label htmlFor="female">زن</Label>
                            </div>
                             <div className="flex items-center space-x-2 space-x-reverse">
                                <RadioGroupItem value="other" id="other" />
                                <Label htmlFor="other">دیگر</Label>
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
