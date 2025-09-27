# Zee FitBox Application Documentation

## 1. Overview

Zee FitBox is a personal fitness and nutrition companion designed to help users track their workouts, discover new exercises, and manage their diet. The application is built as a mobile-first Progressive Web App (PWA) with a focus on a clean, intuitive, and localized (Persian) user experience. It features a highly customizable, real-time design system controlled via a hidden admin panel.

## 2. Core Features

### a. Onboarding Flow
A multi-step process to gather user information, including fitness goals, personal metrics (age, weight, height), dietary preferences, and health conditions. This data is used to personalize the user's experience.

### b. Dashboard & Navigation
- **Main Hub:** A central dashboard provides quick access to the app's primary features.
- **Pill-Shaped Navigation:** A sleek, animated bottom navigation bar provides access to the Workouts, Home, and Nutrition sections.

### c. Workout Tracking
- **Strength Training Log:** Users can log sets, reps, weight, and rest times for their strength training exercises. A history table displays sets logged during the current session.
- **AI-Powered Office Workouts:** The app generates personalized, desk-friendly exercises based on the user's profile. Each workout includes instructions, duration, sets, and reps, displayed in a detailed dialog. Users can log these workouts to track their activity.

### d. Nutrition Management
- **AI Meal Suggestions:** Generates meal ideas based on dietary needs and available ingredients.
- **AI Weekly Meal Plans:** Creates a full weekly meal plan and a corresponding shopping list based on the user's profile and goals.
- **Water Tracking:** A simple interface to track daily water intake.

### e. Challenges
- Users can browse and participate in fitness challenges (e.g., 30-day plank challenge) to stay motivated.

### f. Dynamic Design System & Admin Panel
- **`/ash` Admin Panel:** A hidden, password-protected route (`/ash`) provides a no-code interface to control the app's entire visual theme in real-time.
- **Live Customization:** Administrators can modify design tokens, including:
  - **Colors:** Full control over the app's color palette with a visual color picker.
  - **Border Radius:** Adjust the roundness of UI elements like cards and buttons.
- **Instant Previews:** Changes made in the admin panel are reflected instantly across the entire application, allowing for rapid visual prototyping.
- **Reset to Defaults:** A "Reset" button allows administrators to revert all theme changes back to their original state.

## 3. Technology Stack & Architecture

- **Framework:** [Next.js](https://nextjs.org/) (with App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) with a dynamic CSS Variables system for theming.
- **State Management:** React Context API and `useLocalStorage` for persisting user and theme data.
- **Icons:** [Lucide React](https://lucide.dev/) and custom-made SVG icons.
- **Forms:** [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/) for validation.
- **AI Backend:** [Genkit](https://firebase.google.com/docs/genkit) framework with Google Gemini models.

## 4. AI & Server Logic

The app's intelligence is powered by server-side Genkit "flows" that are executed securely via Next.js Server Actions.

### a. AI Flows (`src/ai/flows/`)

1.  **`generate-personalized-meal-suggestions.ts`**: Provides quick meal ideas from user's ingredients.
2.  **`generate-ai-weekly-meal-plan.ts`**: Creates comprehensive weekly diet plans.
3.  **`generate-office-workouts.ts`**: Generates a list of personalized, desk-friendly exercises with instructions, sets, and reps.

### b. Client-Server Interaction

1.  A user action on the client (e.g., submitting a form) calls an exported server function.
2.  The Next.js Server Action executes the corresponding Genkit flow on the server.
3.  The Genkit flow constructs a prompt using user data and calls the Google Gemini LLM.
4.  The LLM returns structured JSON data (defined by a Zod schema).
5.  The result is returned to the client component, which updates its state and displays the new content to the user.
