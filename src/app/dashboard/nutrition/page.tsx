"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Plus, Sparkles, Loader2 } from "lucide-react";
import { Textarea } from '@/components/ui/textarea';
import { generatePersonalizedMealSuggestions, GeneratePersonalizedMealSuggestionsOutput } from '@/ai/flows/generate-personalized-meal-suggestions';
import { generateAiWeeklyMealPlan, GenerateAiWeeklyMealPlanOutput } from '@/ai/flows/generate-ai-weekly-meal-plan';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function NutritionPage() {
  const [mealSuggestions, setMealSuggestions] = useState<GeneratePersonalizedMealSuggestionsOutput | null>(null);
  const [weeklyPlan, setWeeklyPlan] = useState<GenerateAiWeeklyMealPlanOutput | null>(null);
  const [isGeneratingSuggestions, setIsGeneratingSuggestions] = useState(false);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);


  const handleMealSuggestions = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsGeneratingSuggestions(true);
    setMealSuggestions(null);
    const formData = new FormData(event.currentTarget);
    const dietaryNeeds = formData.get('dietaryNeeds') as string;
    const availableIngredients = formData.get('availableIngredients') as string;

    const result = await generatePersonalizedMealSuggestions({ dietaryNeeds, availableIngredients });
    setMealSuggestions(result);
    setIsGeneratingSuggestions(false);
  };

  const handleWeeklyPlan = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsGeneratingPlan(true);
    setWeeklyPlan(null);
    const formData = new FormData(event.currentTarget);
    const fitnessGoals = formData.get('fitnessGoals') as string;
    const exerciseData = formData.get('exerciseData') as string;
    const dietaryRestrictions = formData.get('dietaryRestrictions') as string;
    const availableIngredients = formData.get('availableIngredientsPlan') as string;

    const result = await generateAiWeeklyMealPlan({ fitnessGoals, exerciseData, dietaryRestrictions, availableIngredients });
    setWeeklyPlan(result);
    setIsGeneratingPlan(false);
  };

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
                        <h3 className="font-semibold">کالری دریافتی</h3>
                        <p className="text-muted-foreground">۱۸۰۰ / ۲۵۰۰ کالری</p>
                    </div>
                    <div>
                        <h3 className="font-semibold">ماکرونوترینت‌ها</h3>
                        <p className="text-muted-foreground">پروتئین: ۱۲۰ گ، کربوهیدرات: ۲۰۰ گ، چربی: ۶۰ گ</p>
                    </div>
                     <div>
                        <h3 className="font-semibold">آب مصرفی</h3>
                        <p className="text-muted-foreground">۶ / ۸ لیوان</p>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="planner">
          <Card>
            <form onSubmit={handleWeeklyPlan}>
              <CardHeader>
                  <CardTitle>برنامه غذایی هفتگی</CardTitle>
                  <CardDescription>برنامه غذایی خود را با کمک هوش مصنوعی تولید کنید.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="space-y-2">
                  <Label htmlFor="fitnessGoals">اهداف تناسب اندام</Label>
                  <Input id="fitnessGoals" name="fitnessGoals" placeholder="مثلا: کاهش وزن، عضله سازی" />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="exerciseData">خلاصه ورزش هفتگی</Label>
                  <Input id="exerciseData" name="exerciseData" placeholder="مثلا: ۳ جلسه تمرین قدرتی، ۲ جلسه کاردیو" />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="dietaryRestrictions">محدودیت های غذایی</Label>
                  <Input id="dietaryRestrictions" name="dietaryRestrictions" placeholder="مثلا: گیاهخوار، عدم تحمل لاکتوز" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="availableIngredientsPlan">مواد اولیه در دسترس</Label>
                    <Textarea id="availableIngredientsPlan" name="availableIngredientsPlan" placeholder="مواد اولیه ای که در خانه دارید را با کاما از هم جدا کنید..." />
                </div>
                <Button type="submit" disabled={isGeneratingPlan} className="w-full">
                  {isGeneratingPlan ? <Loader2 className="animate-spin" /> : <Sparkles className="ml-2 h-4 w-4" />}
                  تولید برنامه غذایی
                </Button>
                {weeklyPlan && (
                  <div className="space-y-4 pt-4 whitespace-pre-wrap">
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
                    <CardDescription>بر اساس مواد اولیه موجود، دستور پخت دریافت کنید.</CardDescription>
                </CardHeader>
                 <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="dietaryNeeds">نیازهای غذایی</Label>
                      <Input id="dietaryNeeds" name="dietaryNeeds" placeholder="مثلا: گیاهخوار، کم کربوهیدرات" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="availableIngredients">مواد اولیه در دسترس</Label>
                      <Textarea id="availableIngredients" name="availableIngredients" placeholder="مواد اولیه ای که در خانه دارید را با کاما از هم جدا کنید..." />
                    </div>
                    <Button type="submit" disabled={isGeneratingSuggestions} className="w-full">
                      {isGeneratingSuggestions ? <Loader2 className="animate-spin" /> : <Sparkles className="ml-2 h-4 w-4" />}
                      دریافت پیشنهاد
                    </Button>
                    {mealSuggestions && (
                      <div className="space-y-2 pt-4 whitespace-pre-wrap">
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
