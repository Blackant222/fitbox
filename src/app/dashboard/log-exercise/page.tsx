"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trash2 } from "lucide-react";

interface ExerciseSet {
  id: number;
  exercise: string;
  weight: number;
  reps: number;
  rest: number;
}

export default function LogExercisePage() {
  const [sets, setSets] = useState<ExerciseSet[]>([]);
  const [exerciseName, setExerciseName] = useState("Bench Press");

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
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight font-headline">
        Log Your Workout
      </h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <form onSubmit={handleAddSet}>
            <CardHeader>
              <CardTitle>Add Set</CardTitle>
              <CardDescription>
                Log the details of your latest set.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="exercise-name">Exercise Name</Label>
                <Input
                  id="exercise-name"
                  value={exerciseName}
                  onChange={(e) => setExerciseName(e.target.value)}
                  placeholder="e.g. Bench Press"
                  required
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input id="weight" name="weight" type="number" placeholder="60" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reps">Reps</Label>
                  <Input id="reps" name="reps" type="number" placeholder="10" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rest">Rest (sec)</Label>
                  <Input id="rest" name="rest" type="number" placeholder="90" required />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit">Log Set</Button>
            </CardFooter>
          </form>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Today's Log</CardTitle>
            <CardDescription>
              Review the sets you've logged today.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Exercise</TableHead>
                  <TableHead className="text-right">Weight</TableHead>
                  <TableHead className="text-right">Reps</TableHead>
                  <TableHead className="text-right">Rest</TableHead>
                  <TableHead className="w-[40px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sets.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center h-24">
                      No sets logged yet.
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
                          <span className="sr-only">Delete set</span>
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
    </div>
  );
}
