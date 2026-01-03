import { Flame } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FFIconProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  xs: 'w-4 h-4',
  sm: 'w-5 h-5',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
};

const iconSizes = {
  xs: 'w-2.5 h-2.5',
  sm: 'w-3 h-3',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
};

export function FFIcon({ size = 'sm', className }: FFIconProps) {
  return (
    <div 
      className={cn(
        "rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-sm",
        sizeClasses[size],
        className
      )}
    >
      <Flame className={cn("text-white", iconSizes[size])} />
    </div>
  );
}
