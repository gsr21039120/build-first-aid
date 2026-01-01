import { 
  Music, CalendarDays, Trophy, Sparkles, Mic, Film, Gamepad2, BookOpen,
  LucideIcon
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Music,
  CalendarDays,
  Trophy,
  Sparkles,
  Mic,
  Film,
  Gamepad2,
  BookOpen,
};

const colorMap: Record<string, string> = {
  Music: 'text-emerald-400',
  CalendarDays: 'text-amber-400',
  Trophy: 'text-cyan-400',
  Sparkles: 'text-violet-400',
  Mic: 'text-rose-400',
  Film: 'text-orange-400',
  Gamepad2: 'text-indigo-400',
  BookOpen: 'text-teal-400',
};

interface CategoryIconProps {
  name: string;
  className?: string;
  colored?: boolean;
}

export function CategoryIcon({ name, className = '', colored = true }: CategoryIconProps) {
  const IconComponent = iconMap[name];
  
  if (!IconComponent) {
    return null;
  }
  
  const colorClass = colored ? colorMap[name] || '' : '';
  
  return <IconComponent className={`${colorClass} ${className}`} />;
}
