
"use client";

import { useEffect, useState } from "react";
import { redirect } from "next/navigation";
import { useUser } from "@/context/user-context";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { user, loading } = useUser();
  const [redirectPath, setRedirectPath] = useState<string | null>(null);

  useEffect(() => {
    if (!loading) {
      if (user && user.onboardingComplete) {
        setRedirectPath("/dashboard");
      } else {
        setRedirectPath("/onboarding");
      }
    }
  }, [user, loading]);

  if (redirectPath) {
    redirect(redirectPath);
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <Skeleton className="h-24 w-24 rounded-full" />
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-6 w-48" />
    </div>
  );
}
