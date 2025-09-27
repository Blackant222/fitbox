
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Plus, LineChart, Clock, Zap, Trash2, Loader2, Info } from "lucide-react";
import { useLocalStorage } from '@/hooks/use-local-storage';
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
import { useUser } from '@/context/user-context';
import { generateOfficeWorkouts, OfficeWorkout } from '@/ai/flows/generate-office-workouts';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ExerciseSet {
  id: number;
  exercise: string;
  weight: number;
  reps: number;
  rest: number;
}

export default function WorkoutsPage() {
    const { user } = useUser();
    const [officeWorkouts, setOfficeWorkouts] = useState<OfficeWorkout[]>([]);
    const [isGeneratingWorkouts, setIsGeneratingWorkouts] = useState(false);
    const [sets, setSets] = useLocalStorage<ExerciseSet[]>('strengthSets', []);
    const [exerciseName, setExerciseName] = useState("پرس سینه");

    useEffect(() => {
        const fetchWorkouts = async () => {
          if (user?.primaryGoal && user?.activityLevel) {
            setIsGeneratingWorkouts(true);
            try {
              const result = await generateOfficeWorkouts({
                primaryGoal: user.primaryGoal,
                activityLevel: user.activityLevel,
              });
              setOfficeWorkouts(result.workouts);
            } catch (error) {
              console.error("Failed to generate office workouts:", error);
              // Optionally, set some default workouts on error
            } finally {
              setIsGeneratingWorkouts(false);
            }
          }
        };
        fetchWorkouts();
    }, [user]);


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
            {isGeneratingWorkouts ? (
                 <div className="flex justify-center items-center h-48">
                    <Loader2 className="w-8 h-8 animate-spin" />
                    <p className="mr-2">در حال تولید تمرینات مناسب شما...</p>
                </div>
            ) : (
            <div className="grid gap-4">
                {officeWorkouts.map((workout) => (
                <Dialog key={workout.title}>
                  <DialogTrigger asChild>
                    <Card className="cursor-pointer hover:bg-accent transition-colors">
                        <CardContent className="p-4 flex items-center gap-4">
                        <Image
                            src={`https://picsum.photos/seed/${workout.title.replace(/\s/g, '-')}/200/200`}
                            alt={workout.title}
                            width={100}
                            height={100}
                            data-ai-hint={workout.imageHint}
                            className="rounded-md object-cover w-24 h-24"
                        />
                        <div className="flex-grow">
                            <h3 className="font-bold">{workout.title}</h3>
                            <p className="text-sm text-muted-foreground">{workout.description}</p>
                            <p className="text-xs text-muted-foreground mt-2 flex items-center">
                               <Clock className="w-3 h-3 ml-1" />
                               {workout.duration}
                            </p>
                        </div>
                         <Button size="icon" variant="ghost">
                            <Info className="w-6 h-6 text-primary" />
                        </Button>
                        </CardContent>
                    </Card>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]" dir="rtl">
                    <DialogHeader>
                      <DialogTitle className="text-2xl">{workout.title}</DialogTitle>
                      <DialogDescription>{workout.description}</DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                        <h4 className="font-semibold mb-2">چگونه انجام دهیم:</h4>
                        <ul className="list-decimal list-inside space-y-2">
                           {workout.instructions.map((step, index) => (
                            <li key={index}>{step}</li>
                           ))}
                        </ul>
                         <Image
                            src={`https://picsum.photos/seed/${workout.title.replace(/\s/g, '-')}/400/300`}
                            alt={workout.title}
                            width={400}
                            height={300}
                            data-ai-hint={workout.imageHint}
                            className="rounded-md object-cover w-full mt-4"
                        />
                    </div>
                  </DialogContent>
                </Dialog>
                ))}
            </div>
            )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
