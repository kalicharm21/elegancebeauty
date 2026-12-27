import {
  BadgeCheck,
  Brush,
  CalendarCheck2,
  Crown,
  Droplets,
  Flower2,
  Gem,
  PartyPopper,
  Palette,
  Scissors,
  Users,
} from 'lucide-react';
import { ServiceIconKey } from '../types';

interface SalonIconProps {
  name: ServiceIconKey;
  className?: string;
  strokeWidth?: number;
}

export function SalonIcon({ name, className = 'w-5 h-5', strokeWidth = 1.5 }: SalonIconProps) {
  switch (name) {
    case 'content_cut':
      return <Scissors className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'spa':
      return <Flower2 className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'auto_awesome':
      return <Crown className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'diamond':
      return <Gem className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'face_retouching_natural':
      return <Droplets className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'brush':
      return <Brush className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'celebration':
      return <PartyPopper className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'event_note':
      return <CalendarCheck2 className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'groups':
      return <Users className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'verified':
      return <BadgeCheck className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    default:
      return <Flower2 className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
  }
}
