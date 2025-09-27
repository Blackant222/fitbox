'use server';
/**
 * @fileOverview An AI agent that generates personalized meal suggestions based on user's dietary needs and available ingredients.
 *
 * - generatePersonalizedMealSuggestions - A function that generates personalized meal suggestions.
 * - GeneratePersonalizedMealSuggestionsInput - The input type for the generatePersonalizedMealSuggestions function.
 * - GeneratePersonalizedMealSuggestionsOutput - The return type for the generatePersonalizedMealSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedMealSuggestionsInputSchema = z.object({
  dietaryNeeds: z
    .string()
    .describe('The dietary needs of the user, e.g., vegetarian, gluten-free, low-carb.'),
  availableIngredients: z
    .string()
    .describe('The ingredients available to the user, e.g., chicken, rice, vegetables.'),
});
export type GeneratePersonalizedMealSuggestionsInput = z.infer<
  typeof GeneratePersonalizedMealSuggestionsInputSchema
>;

const GeneratePersonalizedMealSuggestionsOutputSchema = z.object({
  mealSuggestions: z
    .string()
    .describe('A list of meal suggestions based on the user input.'),
});
export type GeneratePersonalizedMealSuggestionsOutput = z.infer<
  typeof GeneratePersonalizedMealSuggestionsOutputSchema
>;

export async function generatePersonalizedMealSuggestions(
  input: GeneratePersonalizedMealSuggestionsInput
): Promise<GeneratePersonalizedMealSuggestionsOutput> {
  return generatePersonalizedMealSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedMealSuggestionsPrompt',
  input: {
    schema: GeneratePersonalizedMealSuggestionsInputSchema,
  },
  output: {
    schema: GeneratePersonalizedMealSuggestionsOutputSchema,
  },
  prompt: `You are a personal meal suggestion assistant. You will generate a list of meal suggestions based on the user's dietary needs and available ingredients.

Dietary Needs: {{{dietaryNeeds}}}
Available Ingredients: {{{availableIngredients}}}

Meal Suggestions:`,
});

const generatePersonalizedMealSuggestionsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedMealSuggestionsFlow',
    inputSchema: GeneratePersonalizedMealSuggestionsInputSchema,
    outputSchema: GeneratePersonalizedMealSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
