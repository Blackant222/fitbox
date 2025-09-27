
"use client";

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useUser } from '@/context/user-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const restrictions = [
  { id: 'vegetarian', label: 'گیاهخوار' },
  { id: 'vegan', label: 'وگان' },
  { id: 'gluten-free', label: 'بدون گلوتن' },
  { id: 'dairy-free', label: 'بدون لبنیات' },
  { id: 'keto', label: 'کتوژنیک' },
];

const preferences = [
  { id: 'spicy', label: 'غذای تند' },
  { id: 'mediterranean', label: 'مدیترانه‌ای' },
  { id: 'low-carb', label: 'کم کربوهیدرات' },
];

export default function DietaryPreferencesPage() {
  const router = useRouter();
  const { user, updateUser } = useUser();
  const { register, handleSubmit, getValues, setValue } = useForm({
    defaultValues: {
      dietaryRestrictions: user?.dietaryRestrictions || [],
      foodPreferences: user?.foodPreferences || [],
    },
  });

  const handleCheckboxChange = (field: 'dietaryRestrictions' | 'foodPreferences', id: string, checked: boolean) => {
    const currentValues: string[] = getValues(field);
    if (checked) {
      setValue(field, [...currentValues, id]);
    } else {
      setValue(field, currentValues.filter((value) => value !== id));
    }
  };

  const onSubmit = (data: { dietaryRestrictions: string[], foodPreferences: string[] }) => {
    updateUser(data);
    router.push('/onboarding/health-status');
  };

  return (
    <div className="text-center">
        <h1 className="text-3xl font-bold font-headline mb-2">ترجیحات غذایی شما</h1>
        <p className="text-muted-foreground mb-8">به ما کمک کنید تا پیشنهادهای غذایی عالی برای شما پیدا کنیم.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="text-right space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>محدودیت‌های غذایی</CardTitle>
                    <CardDescription>اگر محدودیتی دارید، انتخاب کنید.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {restrictions.map(item => (
                        <div key={item.id} className="flex items-center space-x-2 space-x-reverse">
                            <Checkbox 
                                id={`dr-${item.id}`} 
                                onCheckedChange={(checked) => handleCheckboxChange('dietaryRestrictions', item.id, !!checked)}
                                defaultChecked={getValues('dietaryRestrictions').includes(item.id)}
                            />
                            <Label htmlFor={`dr-${item.id}`}>{item.label}</Label>
                        </div>
                    ))}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>اولویت‌های غذایی</CardTitle>
                    <CardDescription>چه نوع غذاهایی را بیشتر دوست دارید؟</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4">
                     {preferences.map(item => (
                        <div key={item.id} className="flex items-center space-x-2 space-x-reverse">
                            <Checkbox 
                                id={`fp-${item.id}`} 
                                onCheckedChange={(checked) => handleCheckboxChange('foodPreferences', item.id, !!checked)}
                                defaultChecked={getValues('foodPreferences').includes(item.id)}
                            />
                            <Label htmlFor={`fp-${item.id}`}>{item.label}</Label>
                        </div>
                    ))}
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
