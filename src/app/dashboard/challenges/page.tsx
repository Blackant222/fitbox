
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Zap } from "lucide-react";
import Image from "next/image";
import { useLocalStorage } from '@/hooks/use-local-storage';
import { defaultChallenges, Challenge } from '@/lib/data';

export default function ChallengesPage() {
  const [challenges, setChallenges] = useLocalStorage<Challenge[]>('challenges', defaultChallenges);

  const startChallenge = (id: string) => {
    // In a real app, this would involve more complex logic
    // For now, we just log it to show the interaction
    console.log(`Starting challenge ${id}`);
  };

  return (
    <div className="flex flex-col gap-6" dir="rtl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight font-headline">
          چالش‌های ورزشی
        </h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {challenges.map((challenge) => (
          <Card key={challenge.id} className="flex flex-col">
            {challenge.image &&
              <Image
                src={challenge.image.imageUrl}
                alt={challenge.title}
                width={600}
                height={400}
                data-ai-hint={challenge.image.imageHint}
                className="rounded-t-lg object-cover aspect-[3/2]"
              />
            }
            <CardHeader>
                <div className="flex items-center gap-3">
                    <Award className="w-8 h-8 text-primary" />
                    <div>
                        <CardTitle>{challenge.title}</CardTitle>
                        <CardDescription>{challenge.description}</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-end justify-between">
                <span className="text-sm text-muted-foreground">{challenge.duration}</span>
              <Button onClick={() => startChallenge(challenge.id)}>شروع</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
