import { Flame } from 'lucide-react';
import { formatNumber } from '@/lib/formatters';

interface FFTokenBadgeProps {
  amount: number;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export function FFTokenBadge({ amount, size = 'md', showIcon = true }: FFTokenBadgeProps) {
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <div className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-primary font-bold text-primary-foreground ${sizeClasses[size]}`}>
      {showIcon && <Flame className={iconSizes[size]} />}
      <span>{formatNumber(amount)} FF</span>
    </div>
  );
}

interface FFTokenDisplayProps {
  amount: number;
  label?: string;
  trend?: number;
}

export function FFTokenDisplay({ amount, label, trend }: FFTokenDisplayProps) {
  return (
    <div className="flex flex-col">
      {label && (
        <span className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
          {label}
        </span>
      )}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center ff-pulse">
          <span className="text-xs font-bold text-primary-foreground">FF</span>
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold text-foreground">
            {formatNumber(amount)}
          </span>
          {trend !== undefined && (
            <span className={`text-xs font-medium ${trend >= 0 ? 'text-success' : 'text-destructive'}`}>
              {trend >= 0 ? '+' : ''}{trend.toFixed(2)}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
