
"use client";

import { usePathname } from 'next/navigation';
import { Progress } from '@/components/ui/progress';

const steps = [
  '/onboarding',
  '/onboarding/goals',
  '/onboarding/personal-info',
  '/onboarding/dietary-preferences',
  '/onboarding/health-status',
  '/onboarding/summary',
];

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const currentStepIndex = steps.indexOf(pathname);
  const progress = currentStepIndex >= 0 ? ((currentStepIndex + 1) / steps.length) * 100 : 0;

  return (
    <div className="flex flex-col min-h-screen" dir="rtl">
      <header className="sticky top-0 z-10 p-4 bg-background/80 backdrop-blur-sm">
        <Progress value={progress} className="w-full max-w-2xl mx-auto" />
      </header>
      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-2xl">
            {children}
        </div>
      </main>
    </div>
  );
}
