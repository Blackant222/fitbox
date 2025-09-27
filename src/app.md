
# Zee FitBox Application Documentation

## 1. Overview

Zee FitBox is a production-grade personal fitness and nutrition companion designed to help users track their workouts, discover new exercises, and manage their diet. The application is architected for scalability and performance, built as a mobile-first Progressive Web App (PWA) with a focus on a clean, intuitive, and localized (Persian) user experience. It features a highly customizable, real-time design system controlled via a hidden admin panel.

## 2. Core Features

### a. Secure Authentication & User Management
- **Full Authentication Flow:** Users can sign up, log in, and manage their accounts securely, with data persisted in a cloud database (e.g., Firestore).
- **Protected Routes:** User-specific pages (like the dashboard) and the admin panel are protected and only accessible to authenticated users with the correct permissions.

### b. Onboarding Flow
A multi-step process to gather user information, including fitness goals, personal metrics (age, weight, height), dietary preferences, and health conditions. This data is securely stored against the user's profile in the database.

### c. Dashboard & Navigation
- **Main Hub:** A central dashboard provides quick access to the app's primary features.
- **Pill-Shaped Navigation:** A sleek, animated bottom navigation bar provides access to the Workouts, Home, and Nutrition sections.

### d. Workout Tracking
- **Strength Training Log:** Users can log sets, reps, weight, and rest times. This data is saved to their profile in the database for long-term tracking.
- **AI-Powered Office Workouts:** The app generates personalized, desk-friendly exercises based on the user's profile. Users can log these workouts to track their daily activity.

### e. Nutrition Management
- **AI Meal Suggestions:** Generates meal ideas based on dietary needs and available ingredients.
- **AI Weekly Meal Plans:** Creates a full weekly meal plan and a corresponding shopping list, which can be saved to the user's profile.
- **Water Tracking:** A simple interface to track daily water intake, with data persisted across sessions.

### f. Dynamic Design System & Admin Panel
- **`/ash` Admin Panel:** A hidden, password-protected route (`/ash`) provides a no-code interface to control the app's entire visual theme in real-time.
- **Live Customization:** Administrators can modify design tokens (colors, border radius, fonts), with changes reflected instantly across the live application for rapid visual prototyping.
- **Reset to Defaults:** A "Reset" button allows administrators to revert all theme changes back to their original state.

## 3. Technology Stack & Architecture

- **Framework:** [Next.js](https://nextjs.org/) (with App Router for Server-Side Rendering and SEO)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Database:** [Firestore](https://firebase.google.com/docs/firestore) (for scalable, secure, real-time data persistence)
- **Authentication:** [Firebase Authentication](https://firebase.google.com/docs/auth)
- **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) with a dynamic CSS Variables system for theming.
- **State Management:** React Context API for global state (User, Design Theme).
- **AI Backend:** [Genkit](https://firebase.google.com/docs/genkit) framework with Google Gemini models, executed via secure Next.js Server Actions.
- **Deployment:** [Firebase App Hosting](https://firebase.google.com/docs/app-hosting) with CI/CD via GitHub Actions.
- **Testing:** Jest, React Testing Library (Unit/Integration), and Cypress (End-to-End).

## 4. Testing Strategy

The project is configured with a comprehensive testing suite to ensure code quality and prevent regressions.

### a. Test Categories
1.  **Unit Tests (Jest):** These tests validate individual functions and small, isolated pieces of logic.
    -   **Example:** `src/lib/utils.test.ts` tests the `cn` class name utility.
2.  **Integration Tests (Jest & React Testing Library):** These tests verify that multiple components work together as expected.
    -   **Example:** `src/app/onboarding/page.test.tsx` renders the welcome page and ensures its child components and links are present.
3.  **End-to-End (E2E) Tests (Cypress):** These tests simulate a full user journey in a real browser environment to validate critical user flows from start to finish.
    -   **Example:** `cypress/e2e/onboarding.cy.ts` automates the entire onboarding process, from the welcome screen to the final dashboard redirection.

### b. How to Run Tests
- **Run all unit and integration tests:**
  ```bash
  npm test
  ```
- **Run end-to-end tests in an interactive browser:**
  ```bash
  npm run cypress
  ```
- **Run end-to-end tests in a headless browser (for CI):**
  ```bash
  npm run cypress:run
  ```

## 5. Advanced PWA (Progressive Web App) Features

The application is configured to be an installable Progressive Web App, providing a more native-like experience.

### a. App Installability
- A `public/manifest.json` file is configured, allowing users on supported browsers (desktop and mobile) to "install" the application to their home screen or desktop.
- The manifest defines the app's name, icons, and theme colors for a seamless integration with the operating system.

### b. Push Notifications
- The app includes the fundamental client-side logic to request user permission for push notifications.
- When a user agrees, the app is ready to subscribe to a push service. This sets the stage for a full push notification system (e.g., using Firebase Cloud Messaging) to send timely alerts for workouts or meal plan updates, significantly boosting user engagement.

## 6. AI & Server Logic

The app's intelligence is powered by server-side Genkit "flows" that are executed securely via Next.js Server Actions.

### a. AI Flows (`src/ai/flows/`)
1.  **`generate-personalized-meal-suggestions.ts`**: Provides quick meal ideas.
2.  **`generate-ai-weekly-meal-plan.ts`**: Creates comprehensive weekly diet plans.
3.  **`generate-office-workouts.ts`**: Generates personalized, desk-friendly exercises.

### b. Client-Server Interaction
1.  A user action on the client (e.g., submitting a form) calls an exported server function.
2.  The Next.js Server Action executes the corresponding Genkit flow on the server.
3.  The Genkit flow constructs a prompt using user data (securely fetched from Firestore) and calls the Google Gemini LLM.
4.  The LLM returns structured JSON, which is then sent back to the client or saved to the database.

## 7. Production Readiness & DevOps
- **CI/CD:** A GitHub Actions pipeline can be configured to automatically run all tests on every push and deploy to App Hosting on merge to the main branch.
- **Monitoring & Analytics:** The app is ready for integration with services like Firebase Performance Monitoring, Google Analytics, and Crashlytics to track performance metrics, user behavior, and errors in a production environment.
