
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dumbbell, UtensilsCrossed, Target } from 'lucide-react';
import { FitBoxLogo } from '@/components/icons';

const features = [
  {
    icon: Dumbbell,
    title: 'تمرینات خود را ثبت کنید',
    description: 'پیشرفت خود را در تمرینات قدرتی دنبال کنید.'
  },
  {
    icon: UtensilsCrossed,
    title: 'تغذیه هوشمند',
    description: 'برنامه های غذایی و پیشنهادات مبتنی بر هوش مصنوعی دریافت کنید.'
  },
  {
    icon: Target,
    title: 'به چالش ها بپیوندید',
    description: 'با چالش های ۳۰ روزه ما با انگیزه بمانید.'
  }
];

export default function WelcomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <FitBoxLogo className="h-24 w-24 text-primary mb-4" />
      <h1 className="text-4xl font-bold font-headline mb-2">
        به Zee <span className="text-primary">FitBox</span> خوش آمدید
      </h1>
      <p className="text-muted-foreground mb-8">
        همراه شخصی شما برای تناسب اندام و تغذیه
      </p>

      <div className="grid gap-4 md:grid-cols-3 mb-8 max-w-4xl w-full">
        {features.map(feature => (
          <Card key={feature.title} className="text-right">
            <CardHeader>
              <div className="flex items-center gap-4">
                <feature.icon className="w-8 h-8 text-primary" />
                <CardTitle>{feature.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button asChild size="lg">
        <Link href="/onboarding/goals">سفر خود را شروع کنید</Link>
      </Button>
    </div>
  );
}
