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
import { redirect } from 'next/navigation';

interface ExerciseSet {
  id: number;
  exercise: string;
  weight: number;
  reps: number;
  rest: number;
}

export default function LogExercisePage() {
  redirect('/dashboard/strength-training');
}
