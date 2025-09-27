
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Plus, Sparkles, Loader2, Droplets } from "lucide-react";
import { Textarea } from '@/components/ui/textarea';
import { generatePersonalizedMealSuggestions, GeneratePersonalizedMealSuggestionsOutput } from '@/ai/flows/generate-personalized-meal-suggestions';
import { generateAiWeeklyMealPlan, GenerateAiWeeklyMealPlanOutput } from '@/ai/flows/generate-ai-weekly-meal-plan';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useUser } from '@/context/user-context';
import { Progress } from '@/components/ui/progress';
import { useLocalStorage } from '@/hooks/use-local-storage';

export default function NutritionPage() {
  const { user } = useUser();
  const [mealSuggestions, setMealSuggestions] = useState<GeneratePersonalizedMealSuggestionsOutput | null>(null);
  const [weeklyPlan, setWeeklyPlan] = useState<GenerateAiWeeklyMealPlanOutput | null>(null);
  const [isGeneratingSuggestions, setIsGeneratingSuggestions] = useState(false);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  
  const [waterIntake, setWaterIntake] = useLocalStorage('waterIntake', 0);
  const dailyWaterGoal = 8; // glasses

  const handleMealSuggestions = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsGeneratingSuggestions(true);
    setMealSuggestions(null);
    const formData = new FormData(event.currentTarget);
    const availableIngredients = formData.get('availableIngredients') as string;

    const result = await generatePersonalizedMealSuggestions({
      dietaryNeeds: user?.dietaryRestrictions?.join(', ') || 'none',
      availableIngredients,
    });
    setMealSuggestions(result);
    setIsGeneratingSuggestions(false);
  };

  const handleWeeklyPlan = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsGeneratingPlan(true);
    setWeeklyPlan(null);
    const formData = new FormData(event.currentTarget);
    const availableIngredients = formData.get('availableIngredientsPlan') as string;
    
    const result = await generateAiWeeklyMealPlan({
      fitnessGoals: user?.primaryGoal || 'general fitness',
      exerciseData: `User exercises ${user?.activityLevel} per week.`,
      dietaryRestrictions: user?.dietaryRestrictions?.join(', ') || 'none',
      availableIngredients,
    });
    setWeeklyPlan(result);
    setIsGeneratingPlan(false);
  };

  // Dummy data for now, will be replaced with real tracking
  const caloriesConsumed = 1800;
  const calorieGoal = 2500;
  const protein = 120, carbs = 200, fat = 60;

  return (
    <div className="flex flex-col gap-6" dir="rtl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight font-headline">
          تغذیه و رژیم
        </h1>
        <Button>
          <Plus className="ml-2 h-4 w-4" />
          افزودن وعده
        </Button>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">خلاصه</TabsTrigger>
          <TabsTrigger value="planner">برنامه هفتگی</TabsTrigger>
          <TabsTrigger value="suggestions">پیشنهادها</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
            <Card>
                <CardHeader>
                    <CardTitle>خلاصه امروز</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <div className="flex justify-between items-center mb-1">
                          <h3 className="font-semibold">کالری دریافتی</h3>
                          <p className="text-sm text-muted-foreground">{caloriesConsumed} / {calorieGoal} کالری</p>
                        </div>
                        <Progress value={(caloriesConsumed / calorieGoal) * 100} />
                    </div>
                    <div>
                        <h3 className="font-semibold">ماکرونوترینت‌ها</h3>
                        <p className="text-muted-foreground">پروتئین: {protein} گ، کربوهیدرات: {carbs} گ، چربی: {fat} گ</p>
                    </div>
                     <div>
                        <div className="flex justify-between items-center mb-1">
                            <h3 className="font-semibold">آب مصرفی</h3>
                             <p className="text-sm text-muted-foreground">{waterIntake} / {dailyWaterGoal} لیوان</p>
                        </div>
                        <div className='flex items-center gap-2'>
                            <Button size="icon" variant="outline" onClick={() => setWaterIntake(Math.max(0, waterIntake -1))}>-</Button>
                            <Progress value={(waterIntake / dailyWaterGoal) * 100} className="flex-1" />
                            <Button size="icon" variant="outline" onClick={() => setWaterIntake(waterIntake + 1)}>+</Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="planner">
          <Card>
            <form onSubmit={handleWeeklyPlan}>
              <CardHeader>
                  <CardTitle>برنامه غذایی هفتگی</CardTitle>
                  <CardDescription>برنامه غذایی خود را با کمک هوش مصنوعی بر اساس پروفایل خود تولید کنید.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="space-y-2">
                    <Label htmlFor="availableIngredientsPlan">مواد اولیه در دسترس</Label>
                    <Textarea id="availableIngredientsPlan" name="availableIngredientsPlan" placeholder="مواد اولیه ای که در خانه دارید را با کاما از هم جدا کنید..." />
                </div>
                <Button type="submit" disabled={isGeneratingPlan} className="w-full">
                  {isGeneratingPlan ? <Loader2 className="animate-spin" /> : <Sparkles className="ml-2 h-4 w-4" />}
                  تولید برنامه غذایی
                </Button>
                {weeklyPlan && (
                  <div className="space-y-4 pt-4 whitespace-pre-wrap font-sans">
                    <h3 className="font-bold text-lg">برنامه غذایی شما:</h3>
                    <p>{weeklyPlan.weeklyMealPlan}</p>
                    <h3 className="font-bold text-lg">لیست خرید:</h3>
                    <p>{weeklyPlan.shoppingList}</p>
                  </div>
                )}
              </CardContent>
            </form>
          </Card>
        </TabsContent>
        <TabsContent value="suggestions">
            <Card>
              <form onSubmit={handleMealSuggestions}>
                <CardHeader>
                     <CardTitle>پیشنهادهای غذایی</CardTitle>
                    <CardDescription>بر اساس مواد اولیه موجود و نیازهای غذایی‌تان، دستور پخت دریافت کنید.</CardDescription>
                </CardHeader>
                 <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="availableIngredients">مواد اولیه در دسترس</Label>
                      <Textarea id="availableIngredients" name="availableIngredients" placeholder="مواد اولیه ای که در خانه دارید را با کاما از هم جدا کنید..." />
                    </div>
                    <Button type="submit" disabled={isGeneratingSuggestions} className="w-full">
                      {isGeneratingSuggestions ? <Loader2 className="animate-spin" /> : <Sparkles className="ml-2 h-4 w-4" />}
                      دریافت پیشنهاد
                    </Button>
                    {mealSuggestions && (
                      <div className="space-y-2 pt-4 whitespace-pre-wrap font-sans">
                        <h3 className="font-bold text-lg">پیشنهادهای ما برای شما:</h3>
                        <p>{mealSuggestions.mealSuggestions}</p>
                      </div>
                    )}
                 </CardContent>
                </form>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
