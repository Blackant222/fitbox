
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Zap } from "lucide-react";
import Image from 'next/image';
import { useLocalStorage } from "@/hooks/use-local-storage";
import { defaultOfficeWorkouts, OfficeWorkout } from "@/lib/data";

export default function OfficeWorkoutsPage() {
  const [workouts, setWorkouts] = useLocalStorage<OfficeWorkout[]>('officeWorkouts', defaultOfficeWorkouts);

  return (
    <div className="flex flex-col gap-6" dir="rtl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight font-headline">
          ورزش پشت میز
        </h1>
        <Button variant="outline">
            <Clock className="ml-2 h-4 w-4" />
            تنظیم یادآور
        </Button>
      </div>

      <div className="grid gap-4">
        {workouts.map((workout) => (
          <Card key={workout.id}>
            <CardContent className="p-4 flex items-center gap-4">
               {workout.image &&
                 <Image
                    src={workout.image.imageUrl}
                    alt={workout.title}
                    width={100}
                    height={100}
                    data-ai-hint={workout.image.imageHint}
                    className="rounded-md object-cover w-24 h-24"
                />
               }
              <div className="flex-grow">
                <h3 className="font-bold">{workout.title}</h3>
                <p className="text-sm text-muted-foreground">{workout.description}</p>
                 <p className="text-xs text-muted-foreground mt-2">{workout.duration}</p>
              </div>
              <Button size="icon" variant="ghost">
                <Zap className="w-6 h-6 text-primary" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
