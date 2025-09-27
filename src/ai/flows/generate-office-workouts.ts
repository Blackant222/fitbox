'use server';
/**
 * @fileOverview AI-powered office workout generation flow.
 *
 * - generateOfficeWorkouts - A function that generates a list of office workouts.
 * - GenerateOfficeWorkoutsInput - The input type for the generateOfficeWorkouts function.
 * - GenerateOfficeWorkoutsOutput - The return type for the generateOfficeWorkouts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const GenerateOfficeWorkoutsInputSchema = z.object({
  activityLevel: z.string().describe("The user's general weekly activity level (e.g., '1-2 days', '3-4 days', '5-7 days')."),
  primaryGoal: z.string().describe("The user's primary fitness goal (e.g., 'weight-loss', 'muscle-gain', 'general-fitness')."),
});
export type GenerateOfficeWorkoutsInput = z.infer<typeof GenerateOfficeWorkoutsInputSchema>;

export const OfficeWorkoutSchema = z.object({
    title: z.string().describe("The name of the exercise."),
    description: z.string().describe("A brief, one-sentence description of the exercise and its benefit."),
    duration: z.string().describe("The estimated duration of the exercise (e.g., '1 minute', '3 minutes')."),
    instructions: z.array(z.string()).describe("A list of step-by-step instructions on how to perform the exercise."),
    imageHint: z.string().describe("One or two keywords for a stock photo to illustrate the workout, e.g. 'neck stretch' or 'desk pushup'."),
});
export type OfficeWorkout = z.infer<typeof OfficeWorkoutSchema>;

export const GenerateOfficeWorkoutsOutputSchema = z.object({
  workouts: z.array(OfficeWorkoutSchema),
});
export type GenerateOfficeWorkoutsOutput = z.infer<typeof GenerateOfficeWorkoutsOutputSchema>;

export async function generateOfficeWorkouts(input: GenerateOfficeWorkoutsInput): Promise<GenerateOfficeWorkoutsOutput> {
  return generateOfficeWorkoutsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateOfficeWorkoutsPrompt',
  input: {schema: GenerateOfficeWorkoutsInputSchema},
  output: {schema: GenerateOfficeWorkoutsOutputSchema},
  prompt: `You are a fitness coach specializing in ergonomics and office-friendly exercises. Generate a list of 3 distinct, simple, and effective office workouts for a user.

The user's profile is as follows:
- Primary Fitness Goal: {{{primaryGoal}}}
- Weekly Activity Level: {{{activityLevel}}}

Based on this profile, create a list of 3 exercises they can do at their desk. For each exercise, provide a title, a short description, the duration, step-by-step instructions, and a simple two-word hint for finding an image. Focus on exercises that relieve strain from sitting, improve posture, or provide a quick energy boost.
`,
});

const generateOfficeWorkoutsFlow = ai.defineFlow(
  {
    name: 'generateOfficeWorkoutsFlow',
    inputSchema: GenerateOfficeWorkoutsInputSchema,
    outputSchema: GenerateOfficeWorkoutsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
