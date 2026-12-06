import React from 'react';
import {
  CalendarCheck2,
  Camera,
  Headphones,
  Lightbulb,
  MicVocal,
  Music,
  Piano,
  Speaker,
  Users,
  Drum,
} from 'lucide-react';
import type { CategoryIconKey } from '@/lib/constants/categories';
import { cn } from '@/lib/utils/cn';

interface CategoryIconProps {
  iconKey: CategoryIconKey | string;
  className?: string;
}

export function CategoryIcon({ iconKey, className }: CategoryIconProps) {
  const sharedClass = cn('h-5 w-5 text-[#08265C]', className);

  switch (iconKey) {
    case 'oud':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sharedClass}
          aria-hidden="true"
        >
          <path
            d="M16.5 3.5L20.5 7.5"
            stroke="#D5AD59"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M18.5 5.5L13 11"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M13 11C9.5 10.5 6 12.8 5 16C4.2 18.5 5.5 20.5 8 19.8C11.2 18.9 13.5 15.4 13 11Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="9.2" cy="15.2" r="1.5" fill="#D5AD59" />
        </svg>
      );
    case 'org':
      return <Piano className={sharedClass} strokeWidth={1.8} aria-hidden="true" />;
    case 'dj':
      return <Headphones className={sharedClass} strokeWidth={1.8} aria-hidden="true" />;
    case 'singing':
      return <MicVocal className={sharedClass} strokeWidth={1.8} aria-hidden="true" />;
    case 'bands':
      return <Music className={sharedClass} strokeWidth={1.8} aria-hidden="true" />;
    case 'folklore':
      return <Drum className={sharedClass} strokeWidth={1.8} aria-hidden="true" />;
    case 'photography':
      return <Camera className={sharedClass} strokeWidth={1.8} aria-hidden="true" />;
    case 'sound':
      return <Speaker className={sharedClass} strokeWidth={1.8} aria-hidden="true" />;
    case 'lighting':
      return <Lightbulb className={sharedClass} strokeWidth={1.8} aria-hidden="true" />;
    case 'event-planning':
      return <CalendarCheck2 className={sharedClass} strokeWidth={1.8} aria-hidden="true" />;
    default:
      return <Users className={sharedClass} strokeWidth={1.8} aria-hidden="true" />;
  }
}
