"use client";

import { generateAiWeeklyMealPlan } from "@/ai/flows/generate-ai-weekly-meal-plan";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Bot, Sparkles } from "lucide-react";
import React, { useState, useTransition } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type MealPlan = { [day: string]: { [meal: string]: string } };
type ShoppingList = string;

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const initialMealPlan: MealPlan = daysOfWeek.reduce((acc, day) => {
  acc[day] = { Breakfast: "", Lunch: "", Dinner: "" };
  return acc;
}, {} as MealPlan);

export default function MealPlannerPage() {
  const [mealPlan, setMealPlan] = useState<MealPlan>(initialMealPlan);
  const [shoppingList, setShoppingList] = useState<ShoppingList>("");
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleGeneratePlan = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const input = {
      fitnessGoals: formData.get("fitnessGoals") as string,
      exerciseData: formData.get("exerciseData") as string,
      dietaryRestrictions: formData.get("dietaryRestrictions") as string,
      availableIngredients: formData.get("availableIngredients") as string,
    };

    startTransition(async () => {
      const result = await generateAiWeeklyMealPlan(input);
      if (result.weeklyMealPlan && result.shoppingList) {
        try {
          const parsedPlan = JSON.parse(result.weeklyMealPlan);
          setMealPlan(parsedPlan);
          setShoppingList(result.shoppingList);
          toast({
            title: "Success!",
            description: "Your new weekly meal plan has been generated.",
          });
          setDialogOpen(false);
        } catch (error) {
          toast({
            variant: "destructive",
            title: "Parsing Error",
            description: "Could not parse the meal plan from AI. Please try again.",
          });
        }
      } else {
        toast({
          variant: "destructive",
          title: "Uh oh! Something went wrong.",
          description: "There was a problem with your request.",
        });
      }
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight font-headline">
          Weekly Meal Planner
        </h1>
        <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Sparkles className="mr-2" />
              Generate with AI
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <form onSubmit={handleGeneratePlan}>
              <DialogHeader>
                <DialogTitle>Generate AI Meal Plan</DialogTitle>
                <DialogDescription>
                  Fill in your details and let AI create a personalized meal plan
                  for you.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="fitnessGoals" className="text-right">
                    Goals
                  </Label>
                  <Input id="fitnessGoals" name="fitnessGoals" defaultValue="Weight loss" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="dietaryRestrictions" className="text-right">
                    Diet
                  </Label>
                  <Input id="dietaryRestrictions" name="dietaryRestrictions" defaultValue="None" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="exerciseData" className="text-right">
                    Exercise
                  </Label>
                  <Textarea id="exerciseData" name="exerciseData" defaultValue="3x week weightlifting, 2x week cardio" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="availableIngredients" className="text-right">
                    Ingredients
                  </Label>
                  <Textarea id="availableIngredients" name="availableIngredients" defaultValue="Chicken breast, rice, broccoli, spinach" className="col-span-3" />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={isPending}>
                  {isPending ? "Generating..." : "Generate Plan"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="planner">
        <TabsList>
          <TabsTrigger value="planner">Meal Planner</TabsTrigger>
          <TabsTrigger value="shopping-list">Shopping List</TabsTrigger>
        </TabsList>
        <TabsContent value="planner">
          {isPending ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {daysOfWeek.map((day) => (
                <Card key={day}>
                  <CardHeader>
                    <Skeleton className="h-6 w-2/3" />
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Skeleton className="h-5 w-1/4" />
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-5 w-1/4" />
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-5 w-1/4" />
                    <Skeleton className="h-8 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {daysOfWeek.map((day) => (
                <Card key={day}>
                  <CardHeader>
                    <CardTitle>{day}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm">
                    <div>
                      <h4 className="font-semibold">Breakfast</h4>
                      <p className="text-muted-foreground">
                        {mealPlan[day]?.Breakfast || "Not planned"}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Lunch</h4>
                      <p className="text-muted-foreground">
                        {mealPlan[day]?.Lunch || "Not planned"}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Dinner</h4>
                      <p className="text-muted-foreground">
                        {mealPlan[day]?.Dinner || "Not planned"}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
        <TabsContent value="shopping-list">
          <Card>
            <CardHeader>
              <CardTitle>Shopping List</CardTitle>
              <CardDescription>
                Generated based on your weekly meal plan.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isPending ? (
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              ) : shoppingList ? (
                <pre className="whitespace-pre-wrap font-body text-sm">
                  {shoppingList}
                </pre>
              ) : (
                <div className="text-center text-muted-foreground py-10 flex flex-col items-center gap-2">
                  <Bot />
                  <p>Generate a meal plan to see your shopping list.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
