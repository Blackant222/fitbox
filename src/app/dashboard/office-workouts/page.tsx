import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Zap } from "lucide-react";
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';

const officeWorkouts = [
  {
    title: "کشش گردن",
    description: "برای رفع گرفتگی گردن و شانه‌ها.",
    duration: "۱ دقیقه",
    image: placeholderImages.placeholderImages.find(p => p.id === 'salmon-asparagus'),
  },
  {
    title: "کشش مچ دست",
    description: "جلوگیری از درد مچ ناشی از تایپ.",
    duration: "۲ دقیقه",
     image: placeholderImages.placeholderImages.find(p => p.id === 'grilled-chicken'),
  },
  {
    title: "بلند شدن و راه رفتن",
    description: "یک استراحت کوتاه برای بهبود گردش خون.",
    duration: "۵ دقیقه",
     image: placeholderImages.placeholderImages.find(p => p.id === 'smoothie-green'),
  },
];

export default function OfficeWorkoutsPage() {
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
        {officeWorkouts.map((workout) => (
          <Card key={workout.title}>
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
