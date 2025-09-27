'use server';
/**
 * @fileOverview AI-powered weekly meal plan generation flow that integrates exercise progress.
 *
 * - generateAiWeeklyMealPlan - A function that generates a customized weekly meal plan.
 * - GenerateAiWeeklyMealPlanInput - The input type for the generateAiWeeklyMealPlan function.
 * - GenerateAiWeeklyMealPlanOutput - The return type for the generateAiWeeklyMealPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAiWeeklyMealPlanInputSchema = z.object({
  fitnessGoals: z.string().describe('The user’s fitness goals (e.g., weight loss, muscle gain).'),
  exerciseData: z.string().describe('A summary of the user’s exercise data for the week, including types of exercises, duration, and intensity.'),
  dietaryRestrictions: z.string().describe('Any dietary restrictions or preferences (e.g., vegetarian, vegan, gluten-free).'),
  availableIngredients: z.string().describe('A list of ingredients the user has available.'),
});
export type GenerateAiWeeklyMealPlanInput = z.infer<typeof GenerateAiWeeklyMealPlanInputSchema>;

const GenerateAiWeeklyMealPlanOutputSchema = z.object({
  weeklyMealPlan: z.string().describe('A detailed weekly meal plan, including recipes and portion sizes, aligned with the user’s fitness goals and exercise progress.'),
  shoppingList: z.string().describe('A shopping list of ingredients needed for the weekly meal plan.'),
});
export type GenerateAiWeeklyMealPlanOutput = z.infer<typeof GenerateAiWeeklyMealPlanOutputSchema>;

export async function generateAiWeeklyMealPlan(input: GenerateAiWeeklyMealPlanInput): Promise<GenerateAiWeeklyMealPlanOutput> {
  return generateAiWeeklyMealPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAiWeeklyMealPlanPrompt',
  input: {schema: GenerateAiWeeklyMealPlanInputSchema},
  output: {schema: GenerateAiWeeklyMealPlanOutputSchema},
  prompt: `You are a personal nutritionist. Generate a customized weekly meal plan that aligns with the user's fitness goals and integrates with their exercise progress.

Fitness Goals: {{{fitnessGoals}}}
Exercise Data: {{{exerciseData}}}
Dietary Restrictions: {{{dietaryRestrictions}}}
Available Ingredients: {{{availableIngredients}}}

Ensure the meal plan includes recipes and portion sizes and provide a shopping list of ingredients needed for the weekly meal plan.`,
});

const generateAiWeeklyMealPlanFlow = ai.defineFlow(
  {
    name: 'generateAiWeeklyMealPlanFlow',
    inputSchema: GenerateAiWeeklyMealPlanInputSchema,
    outputSchema: GenerateAiWeeklyMealPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
