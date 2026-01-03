import { Flame } from 'lucide-react';
import { formatNumber } from '@/lib/formatters';
import { FFIcon } from './FFIcon';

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
    sm: 'xs' as const,
    md: 'sm' as const,
    lg: 'md' as const,
  };

  return (
    <div className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 font-bold text-white shadow-lg shadow-orange-500/20 ${sizeClasses[size]}`}>
      {showIcon && <FFIcon size={iconSizes[size]} />}
      <span>{formatNumber(amount)} FF</span>
    </div>
  );
}

interface FFTokenDisplayProps {
  brlPrice?: number;
  brlTrend?: number;
  usdPrice?: number;
  usdTrend?: number;
  // Legacy props for backward compatibility
  amount?: number;
  label?: string;
  trend?: number;
}

export function FFTokenDisplay({ brlPrice, brlTrend, usdPrice, usdTrend, amount, label, trend }: FFTokenDisplayProps) {
  // New dual-currency display
  if (brlPrice !== undefined && usdPrice !== undefined) {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          {/* Foguinho icon with glow effect */}
          <div className="relative">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-background flex items-center justify-center">
              <span className="text-[8px] text-white font-bold">↑</span>
            </div>
          </div>
          
          <div className="flex flex-col gap-0.5">
            {/* BRL Price */}
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-foreground">
                R$ {brlPrice.toFixed(2)}
              </span>
              {brlTrend !== undefined && (
                <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${brlTrend >= 0 ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                  {brlTrend >= 0 ? '+' : ''}{brlTrend.toFixed(1)}%
                </span>
              )}
            </div>
            
            {/* USD Price */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                $ {usdPrice.toFixed(2)} USD
              </span>
              {usdTrend !== undefined && (
                <span className={`text-[10px] font-medium ${usdTrend >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {usdTrend >= 0 ? '+' : ''}{usdTrend.toFixed(1)}%
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Legacy single-value display
  return (
    <div className="flex flex-col">
      {label && (
        <span className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
          {label}
        </span>
      )}
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
          <Flame className="w-5 h-5 text-white" />
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold text-foreground">
            {formatNumber(amount ?? 0)} FF
          </span>
          {trend !== undefined && (
            <span className={`text-xs font-semibold ${trend >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {trend >= 0 ? '+' : ''}{trend.toFixed(2)}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
