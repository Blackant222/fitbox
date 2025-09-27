
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Plus, LineChart, Clock, Zap, Trash2 } from "lucide-react";
import { useLocalStorage } from '@/hooks/use-local-storage';
import { defaultOfficeWorkouts, OfficeWorkout } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from 'next/image';

interface ExerciseSet {
  id: number;
  exercise: string;
  weight: number;
  reps: number;
  rest: number;
}

export default function WorkoutsPage() {
    const [workouts] = useLocalStorage<OfficeWorkout[]>('officeWorkouts', defaultOfficeWorkouts);
    const [sets, setSets] = useLocalStorage<ExerciseSet[]>('strengthSets', []);
    const [exerciseName, setExerciseName] = useState("پرس سینه");

    const handleAddSet = (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const newSet: ExerciseSet = {
        id: Date.now(),
        exercise: exerciseName,
        weight: Number(formData.get("weight")),
        reps: Number(formData.get("reps")),
        rest: Number(formData.get("rest")),
      };
      setSets([...sets, newSet]);
      event.currentTarget.reset();
    };
  
    const handleDeleteSet = (id: number) => {
      setSets(sets.filter((set) => set.id !== id));
    };

  return (
    <div className="flex flex-col gap-6" dir="rtl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight font-headline">
          تمرینات
        </h1>
        <Button variant="outline">
            <LineChart className="ml-2 h-4 w-4" />
            مشاهده پیشرفت
        </Button>
      </div>

      <Tabs defaultValue="strength">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="strength">قدرتی</TabsTrigger>
          <TabsTrigger value="office">پشت میز</TabsTrigger>
        </TabsList>
        <TabsContent value="strength">
            <div className="grid gap-6">
                <Card>
                <form onSubmit={handleAddSet}>
                    <CardHeader>
                    <CardTitle>افزودن ست</CardTitle>
                    <CardDescription>
                        جزئیات ست جدید خود را وارد کنید.
                    </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="exercise-name">نام حرکت</Label>
                        <Input
                        id="exercise-name"
                        value={exerciseName}
                        onChange={(e) => setExerciseName(e.target.value)}
                        placeholder="مثلا: پرس سینه"
                        required
                        />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                        <Label htmlFor="weight">وزن (کیلوگرم)</Label>
                        <Input id="weight" name="weight" type="number" placeholder="60" required />
                        </div>
                        <div className="space-y-2">
                        <Label htmlFor="reps">تکرار</Label>
                        <Input id="reps" name="reps" type="number" placeholder="10" required />
                        </div>
                        <div className="space-y-2">
                        <Label htmlFor="rest">استراحت (ثانیه)</Label>                        
                        <Input id="rest" name="rest" type="number" placeholder="90" required />
                        </div>
                    </div>
                    </CardContent>
                    <CardFooter>
                    <Button type="submit">
                        <Plus className="ml-2 h-4 w-4" />
                        ثبت ست
                        </Button>
                    </CardFooter>
                </form>
                </Card>

                <Card>
                <CardHeader>
                    <CardTitle>گزارش امروز</CardTitle>
                    <CardDescription>
                    ست‌هایی که امروز ثبت کرده‌اید.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>حرکت</TableHead>
                        <TableHead className="text-right">وزن</TableHead>
                        <TableHead className="text-right">تکرار</TableHead>
                        <TableHead className="text-right">استراحت</TableHead>
                        <TableHead className="w-[40px]"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {sets.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center h-24">
                            هنوز ستی ثبت نشده است.
                            </TableCell>
                        </TableRow>
                        ) : (
                        sets.map((set) => (
                            <TableRow key={set.id}>
                            <TableCell className="font-medium">{set.exercise}</TableCell>
                            <TableCell className="text-right">{set.weight} kg</TableCell>
                            <TableCell className="text-right">{set.reps}</TableCell>
                            <TableCell className="text-right">{set.rest}s</TableCell>
                            <TableCell>
                                <Button variant="ghost" size="icon" onClick={() => handleDeleteSet(set.id)}>
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">حذف ست</span>
                                </Button>
                            </TableCell>
                            </TableRow>
                        ))
                        )}
                    </TableBody>
                    </Table>
                </CardContent>
                </Card>
            </div>
        </TabsContent>
        <TabsContent value="office">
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
        </TabsContent>
      </Tabs>
    </div>
  );
}
