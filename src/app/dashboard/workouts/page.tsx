
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Plus, LineChart, Clock, Zap, Trash2, Loader2, Info, Dumbbell, Activity, Check } from "lucide-react";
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
import { useUser } from '@/context/user-context';
import { generateOfficeWorkouts, OfficeWorkout } from '@/ai/flows/generate-office-workouts';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import * as WorkoutIcons from '@/components/workout-icons';


interface ExerciseSet {
  id: number;
  exercise: string;
  weight: number;
  reps: number;
  rest: number;
}

interface LoggedOfficeWorkout {
    id: number;
    title: string;
    duration: string;
    sets: string;
    reps: string;
    completedAt: string;
}

export default function WorkoutsPage() {
    const { user } = useUser();
    const [officeWorkouts, setOfficeWorkouts] = useState<OfficeWorkout[]>([]);
    const [isGeneratingWorkouts, setIsGeneratingWorkouts] = useState(false);
    const [sets, setSets] = useLocalStorage<ExerciseSet[]>('strengthSets', []);
    const [loggedOfficeWorkouts, setLoggedOfficeWorkouts] = useLocalStorage<LoggedOfficeWorkout[]>('loggedOfficeWorkouts', []);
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

    const handleLogOfficeWorkout = (workout: OfficeWorkout, closeDialog: () => void) => {
        const newLog: LoggedOfficeWorkout = {
            id: Date.now(),
            title: workout.title,
            duration: workout.duration,
            sets: workout.sets,
            reps: workout.reps,
            completedAt: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
        };
        setLoggedOfficeWorkouts([...loggedOfficeWorkouts, newLog]);
        closeDialog(); // Close the dialog after logging
    };

    const handleDeleteLoggedOfficeWorkout = (id: number) => {
        setLoggedOfficeWorkouts(loggedOfficeWorkouts.filter((log) => log.id !== id));
    };
    
    const getWorkoutIcon = (iconName: string) => {
        const IconComponent = (WorkoutIcons as any)[iconName];
        return IconComponent ? <IconComponent className="w-24 h-24 text-primary" /> : <WorkoutIcons.DefaultWorkoutIcon className="w-24 h-24 text-primary" />;
    };

    const todayLoggedOfficeWorkouts = loggedOfficeWorkouts.filter(log => {
        // Simple date check for today. In a real app, this should be more robust.
        return new Date(log.id).toDateString() === new Date().toDateString();
    });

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
          <TabsTrigger value="strength"><Dumbbell className="mr-2" />قدرتی</TabsTrigger>
          <TabsTrigger value="office"><Activity className="mr-2" />پشت میز</TabsTrigger>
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
                        <TableHead className="text-center">وزن</TableHead>
                        <TableHead className="text-center">تکرار</TableHead>
                        <TableHead className="text-center">استراحت</TableHead>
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
                            <TableCell className="text-center">{set.weight} kg</TableCell>
                            <TableCell className="text-center">{set.reps}</TableCell>
                            <TableCell className="text-center">{set.rest}s</TableCell>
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
            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>تمرینات پیشنهادی برای شما</CardTitle>
                        <CardDescription>بر اساس پروفایل شما، این تمرینات سریع برای یک روز کاری عالی هستند.</CardDescription>
                    </CardHeader>
                    <CardContent>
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
                                <div className="w-24 h-24 flex items-center justify-center bg-primary/10 rounded-lg">
                                    {getWorkoutIcon(workout.imageHint)}
                                </div>
                                <div className="flex-grow">
                                    <h3 className="font-bold">{workout.title}</h3>
                                    <p className="text-sm text-muted-foreground">{workout.description}</p>
                                    <div className="text-xs text-muted-foreground mt-2 flex items-center gap-x-4">
                                        <span className="flex items-center"><Clock className="w-3 h-3 ml-1" />{workout.duration}</span>
                                        <span className="flex items-center"><Dumbbell className="w-3 h-3 ml-1" />{workout.sets}</span>
                                        <span className="flex items-center"><Activity className="w-3 h-3 ml-1" />{workout.reps}</span>
                                    </div>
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
                            <div className="py-4 text-right">
                                <div className="w-full h-48 flex items-center justify-center bg-primary/10 rounded-lg mb-4">
                                {getWorkoutIcon(workout.imageHint)}
                                </div>
                                <div className="flex justify-around mb-4 text-center">
                                    <div><p className="font-bold">{workout.duration}</p><p className="text-xs text-muted-foreground">مدت زمان</p></div>
                                    <div><p className="font-bold">{workout.sets}</p><p className="text-xs text-muted-foreground">ست‌ها</p></div>
                                    <div><p className="font-bold">{workout.reps}</p><p className="text-xs text-muted-foreground">تکرارها</p></div>
                                </div>
                                <h4 className="font-semibold mb-2">چگونه انجام دهیم:</h4>
                                <ul className="list-decimal list-inside space-y-2">
                                {workout.instructions.map((step, index) => (
                                    <li key={index}>{step}</li>
                                ))}
                                </ul>
                            </div>
                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button variant="outline">بستن</Button>
                                </DialogClose>
                                <DialogClose asChild>
                                    <Button onClick={(e) => {
                                        const closeDialog = () => e.currentTarget.click();
                                        handleLogOfficeWorkout(workout, closeDialog);
                                    }}>
                                        <Check className="ml-2 h-4 w-4" />
                                        ثبت تمرین
                                    </Button>
                                </DialogClose>
                            </DialogFooter>
                        </DialogContent>
                        </Dialog>
                        ))}
                    </div>
                    )}
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>گزارش امروز</CardTitle>
                        <CardDescription>تمرینات پشت میزی که امروز ثبت کرده‌اید.</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>حرکت</TableHead>
                            <TableHead className="text-center">زمان ثبت</TableHead>
                            <TableHead className="text-center">مدت</TableHead>
                            <TableHead className="text-center">ست</TableHead>
                            <TableHead className="text-center">تکرار</TableHead>
                            <TableHead className="w-[40px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {todayLoggedOfficeWorkouts.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center h-24">
                                هنوز تمرینی ثبت نشده است.
                                </TableCell>
                            </TableRow>
                            ) : (
                                todayLoggedOfficeWorkouts.map((log) => (
                                <TableRow key={log.id}>
                                <TableCell className="font-medium">{log.title}</TableCell>
                                <TableCell className="text-center">{log.completedAt}</TableCell>
                                <TableCell className="text-center">{log.duration}</TableCell>
                                <TableCell className="text-center">{log.sets}</TableCell>
                                <TableCell className="text-center">{log.reps}</TableCell>
                                <TableCell>
                                    <Button variant="ghost" size="icon" onClick={() => handleDeleteLoggedOfficeWorkout(log.id)}>
                                    <Trash2 className="h-4 w-4" />
                                    <span className="sr-only">حذف</span>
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
      </Tabs>
    </div>
  );
}

