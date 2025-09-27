"use client";

import { generatePersonalizedMealSuggestions } from "@/ai/flows/generate-personalized-meal-suggestions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Bot, Sparkles } from "lucide-react";
import { useState, useTransition } from "react";

export default function MealSuggestionsPage() {
  const [suggestions, setSuggestions] = useState("");
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleGenerateSuggestions = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuggestions("");
    const formData = new FormData(event.currentTarget);
    const input = {
      dietaryNeeds: formData.get("dietaryNeeds") as string,
      availableIngredients: formData.get("availableIngredients") as string,
    };

    if (!input.availableIngredients) {
      toast({
        variant: "destructive",
        title: "Missing Ingredients",
        description: "Please list the ingredients you have.",
      });
      return;
    }

    startTransition(async () => {
      const result = await generatePersonalizedMealSuggestions(input);
      if (result.mealSuggestions) {
        setSuggestions(result.mealSuggestions);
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
      <h1 className="text-2xl font-bold tracking-tight font-headline">
        Meal Suggestions
      </h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <form onSubmit={handleGenerateSuggestions}>
            <CardHeader>
              <CardTitle>Find a Recipe</CardTitle>
              <CardDescription>
                Tell us what you have, and we'll suggest a recipe.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Dietary Needs</Label>
                <Select name="dietaryNeeds" defaultValue="any">
                  <SelectTrigger>
                    <SelectValue placeholder="Select your dietary needs" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="vegetarian">Vegetarian</SelectItem>
                    <SelectItem value="vegan">Vegan</SelectItem>
                    <SelectItem value="gluten-free">Gluten-Free</SelectItem>
                    <SelectItem value="low-carb">Low-Carb</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="availableIngredients">Available Ingredients</Label>
                <Textarea
                  id="availableIngredients"
                  name="availableIngredients"
                  placeholder="e.g., chicken, rice, tomatoes, onion..."
                  rows={5}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isPending}>
                <Sparkles className="mr-2" />
                {isPending ? "Generating..." : "Get Suggestions"}
              </Button>
            </CardFooter>
          </form>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI-Generated Suggestions</CardTitle>
            <CardDescription>
              Here are some ideas based on your input.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isPending ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ) : suggestions ? (
              <pre className="whitespace-pre-wrap font-body text-sm">{suggestions}</pre>
            ) : (
              <div className="text-center text-muted-foreground py-10 flex flex-col items-center gap-2">
                <Bot />
                <p>Your meal suggestions will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
