# Zee FitBox Application Documentation

## 1. Overview

Zee FitBox is a personal fitness and nutrition companion designed to help users track their workouts, discover new exercises, and manage their diet. The application is built as a mobile-first Progressive Web App (PWA) with a focus on a clean, intuitive, and localized (Persian) user experience. It is part of a larger "Zee" super-app ecosystem.

## 2. Core Features

The app is organized into four main sections, accessible via a bottom navigation bar:

### a. Strength Training Log (دفترچه ثبت تمرینات قدرتی)
- **Log Workouts:** Users can log sets, reps, weight, and rest times for their strength training exercises.
- **View History:** A table displays the sets logged during the current session.

### b. Office Workouts (ورزش پشت میز)
- **Quick Exercises:** A list of short, 1-5 minute exercises suitable for an office environment.
- **Reminders:** (Future) Users can set reminders for activity breaks.

### c. 30-Day Fitness Challenges (چالش‌های ۳۰ روزه ورزشی)
- **Engaging Challenges:** Users can join daily challenges like planks, squats, or yoga.
- **Motivation:** Challenges are designed to be motivational and track progress.

### d. Diet and Nutrition (تغذیه و رژیم درمانی)
- **AI-Powered Meal Suggestions:** Generates meal ideas based on dietary needs and available ingredients.
- **AI-Powered Weekly Meal Plans:** Creates a full weekly meal plan and a corresponding shopping list based on fitness goals, exercise data, and dietary restrictions.
- **Track Intake:** (Future) Users will be able to track daily calories, macronutrients, and water consumption.

## 3. Technology Stack & Libraries

The application is built using a modern, robust tech stack:

- **Framework:** [Next.js](https://nextjs.org/) (with App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **UI Components:** [ShadCN UI](https://ui.shadcn.com/) - A collection of beautifully designed, accessible, and customizable React components.
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework for rapid UI development.
- **Icons:** [Lucide React](https://lucide.dev/) - A clean and consistent icon set.
- **Forms:** [React Hook Form](https://react-hook-form.com/)
- **Schema Validation:** [Zod](https://zod.dev/)

## 4. Backend & AI Logic Flow

The application leverages Google's Generative AI for its intelligent features through the **Genkit** framework.

### a. Genkit Framework
[Genkit](https://firebase.google.com/docs/genkit) is a Node.js framework for building production-ready AI-powered features. It provides the tools to define, run, and monitor AI flows. In this app, we use it to connect to the Google Gemini family of models.

### b. AI Flows

The AI logic is encapsulated in two server-side "flows" located in `src/ai/flows/`:

1.  **`generate-personalized-meal-suggestions.ts`**:
    -   **Purpose:** To provide quick meal ideas.
    -   **Input:** `dietaryNeeds` (e.g., vegetarian) and `availableIngredients`.
    -   **Process:** The flow takes the user's input and passes it to a `gemini-2.5-flash` model via a structured prompt.
    -   **Output:** A list of `mealSuggestions`.

2.  **`generate-ai-weekly-meal-plan.ts`**:
    -   **Purpose:** To create a comprehensive weekly diet plan.
    -   **Input:** `fitnessGoals`, `exerciseData`, `dietaryRestrictions`, and `availableIngredients`.
    -   **Process:** This flow uses a more detailed prompt, instructing the AI to act as a personal nutritionist. It considers all the user's inputs to generate a holistic plan.
    -   **Output:** A `weeklyMealPlan` (string with recipes and portions) and a `shoppingList`.

### c. How it Works (Client to Server)

1.  A user fills out a form in the "Nutrition" tab (e.g., the meal suggestions form).
2.  The client-side component (`src/app/dashboard/nutrition/page.tsx`) calls the exported server function (e.g., `generatePersonalizedMealSuggestions`).
3.  Because Next.js Server Actions are used (indicated by the `'use server';` directive in the flow files), this function securely executes on the server.
4.  The server function invokes the Genkit flow, which in turn calls the Google Gemini LLM.
5.  The LLM processes the prompt and returns structured JSON data (as defined by the Zod output schema).
6.  The Genkit flow returns this data to the server function.
7.  The server function returns the result to the client component.
8.  The client component updates its state with the AI-generated content and displays it to the user.
