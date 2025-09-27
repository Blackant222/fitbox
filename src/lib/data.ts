
import { placeholderImages, ImagePlaceholderData, getImage } from './placeholder-images';

export type Challenge = {
    id: string;
    title: string;
    description: string;
    duration: string;
    icon: any; // In a real app, this might be a string for an icon component name
    image?: ImagePlaceholderData;
};

export const defaultChallenges: Challenge[] = [
    {
      id: "plank-30-day",
      title: "چالش ۳۰ روزه پلانک",
      description: "قدرت هسته بدن خود را افزایش دهید.",
      icon: 'Award',
      image: getImage('plank-challenge'),
      duration: "۳۰ روز",
    },
    {
      id: "squat-30-day",
      title: "چالش اسکات",
      description: "پاهایی قوی‌تر بسازید.",
      icon: 'Award',
      image: getImage('squat-challenge'),
      duration: "۳۰ روز",
    },
    {
      id: "yoga-15-day",
      title: "چالش یوگا صبحگاهی",
      description: "روز خود را با انرژی شروع کنید.",
      icon: 'Zap',
      image: getImage('yoga-challenge'),
      duration: "۱۵ روز",
    },
];

export type OfficeWorkout = {
    id: string;
    title: string;
    description: string;
    duration: string;
    image?: ImagePlaceholderData;
}

export const defaultOfficeWorkouts: OfficeWorkout[] = [
    {
      id: "neck-stretch",
      title: "کشش گردن",
      description: "برای رفع گرفتگی گردن و شانه‌ها.",
      duration: "۱ دقیقه",
      image: getImage('neck-stretch'),
    },
    {
      id: "wrist-stretch",
      title: "کشش مچ دست",
      description: "جلوگیری از درد مچ ناشی از تایپ.",
      duration: "۲ دقیقه",
       image: getImage('wrist-stretch'),
    },
    {
      id: "walk-break",
      title: "بلند شدن و راه رفتن",
      description: "یک استراحت کوتاه برای بهبود گردش خون.",
      duration: "۵ دقیقه",
       image: getImage('walk-break'),
    },
];
