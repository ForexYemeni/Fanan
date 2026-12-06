import React from 'react';
import {
  Camera,
  CalendarCheck2,
  Disc3,
  Drum,
  Lightbulb,
  MicVocal,
  Music,
  Piano,
  Speaker,
  Users,
} from 'lucide-react';
import type { CategoryIconKey } from '@/lib/constants/categories';
import { cn } from '@/lib/utils/cn';

interface CategoryIconProps {
  iconKey: CategoryIconKey | string;
  className?: string;
}

export function CategoryIcon({ iconKey, className }: CategoryIconProps) {
  const sharedClass = cn('h-6 w-6 text-[#C6A15B]', className);

  switch (iconKey) {
    case 'oud':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={sharedClass}
          aria-hidden="true"
        >
          <path d="M16.5 3.5L20.5 7.5" />
          <path d="M18.5 5.5L13 11" />
          <path d="M13 11C9.5 10.5 6 12.8 5 16C4.2 18.5 5.5 20.5 8 19.8C11.2 18.9 13.5 15.4 13 11Z" />
          <circle cx="9.2" cy="15.2" r="1.4" />
        </svg>
      );
    case 'org':
      return <Piano className={sharedClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'dj':
      return <Disc3 className={sharedClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'singing':
      return <MicVocal className={sharedClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'bands':
      return <Users className={sharedClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'folklore':
      return <Drum className={sharedClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'photography':
      return <Camera className={sharedClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'sound':
      return <Speaker className={sharedClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'lighting':
      return <Lightbulb className={sharedClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'event-planning':
      return <CalendarCheck2 className={sharedClass} strokeWidth={1.6} aria-hidden="true" />;
    default:
      return <Music className={sharedClass} strokeWidth={1.6} aria-hidden="true" />;
  }
}
