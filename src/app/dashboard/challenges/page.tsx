import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Zap } from "lucide-react";
import Image from "next/image";
import placeholderImages from '@/lib/placeholder-images.json';

const challenges = [
  {
    title: "چالش ۳۰ روزه پلانک",
    description: "قدرت هسته بدن خود را افزایش دهید.",
    icon: Award,
    image: placeholderImages.placeholderImages.find(p => p.id === 'quinoa-salad'),
    duration: "۳۰ روز",
  },
  {
    title: "چالش اسکات",
    description: "پاهایی قوی‌تر بسازید.",
    icon: Award,
    image: placeholderImages.placeholderImages.find(p => p.id === 'salad-bowl'),
    duration: "۳۰ روز",
  },
  {
    title: "چالش یوگا صبحگاهی",
    description: "روز خود را با انرژی شروع کنید.",
    icon: Zap,
    image: placeholderImages.placeholderImages.find(p => p.id === 'oatmeal-berries'),
    duration: "۱۵ روز",
  },
];

export default function ChallengesPage() {
  return (
    <div className="flex flex-col gap-6" dir="rtl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight font-headline">
          چالش‌های ورزشی
        </h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {challenges.map((challenge) => (
          <Card key={challenge.title} className="flex flex-col">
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
            <CardHeader className="flex-row items-center gap-4">
              <challenge.icon className="w-8 h-8 text-primary" />
              <div>
                <CardTitle>{challenge.title}</CardTitle>
                <CardDescription>{challenge.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-end justify-between">
                <span className="text-sm text-muted-foreground">{challenge.duration}</span>
              <Button>شروع</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
