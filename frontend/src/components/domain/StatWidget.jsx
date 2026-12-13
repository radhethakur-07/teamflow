import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { cn } from '../../utils/cn.js';

/**
 * Stepped Warm Stone KPI Card — Display numeric telemetry in Syne + Spline Sans Mono.
 */
export const StatWidget = ({
  title,
  value,
  trend,
  trendLabel,
  change,
  icon: Icon,
  variant,
  color,
  className = '',
}) => {
  const activeVariant = variant || color || 'stone';
  const activeLabel = trendLabel || change || '';

  let displayValue = value;
  if (typeof value === 'object' && value !== null) {
    displayValue = value.totalEvents ?? value.count ?? value.total ?? value.value ?? 0;
  } else if (displayValue === null || displayValue === undefined) {
    displayValue = 0;
  }

  const isPositive = trend === 'up' || (typeof trend === 'string' && trend.startsWith('+'));
  const isNegative = trend === 'down' || (typeof trend === 'string' && trend.startsWith('-'));

  const themes = {
    forest: {
      surface: 'bg-ink text-bone border-ink',
      title: 'text-stone-300',
      value: 'text-bone',
      sub: 'text-stone-400',
      trend: 'text-petrol-200',
    },
    dark: {
      surface: 'bg-ink text-bone border-ink',
      title: 'text-stone-300',
      value: 'text-bone',
      sub: 'text-stone-400',
      trend: 'text-petrol-200',
    },
    sakura: {
      surface: 'bg-stone-100 text-ink border-stone-400',
      title: 'text-ink-600',
      value: 'text-ink',
      sub: 'text-ink-500',
      trend: 'text-petrol',
    },
    petrol: {
      surface: 'bg-petrol-100 text-petrol-900 border-petrol/30',
      title: 'text-petrol-800',
      value: 'text-petrol-900',
      sub: 'text-petrol-800',
      trend: 'text-petrol-800',
    },
    moss: {
      surface: 'bg-stone-200 text-ink border-stone-400',
      title: 'text-ink-600',
      value: 'text-ink',
      sub: 'text-ink-600',
      trend: 'text-petrol',
    },
    peach: {
      surface: 'bg-stone-50 text-ink border-stone-300',
      title: 'text-ink-500',
      value: 'text-ink',
      sub: 'text-ink-500',
      trend: 'text-vermilion',
    },
    crimson: {
      surface: 'bg-vermilion-100 text-vermilion-900 border-vermilion/35',
      title: 'text-vermilion-700',
      value: 'text-vermilion-800',
      sub: 'text-vermilion-700',
      trend: 'text-vermilion-700',
    },
    stone: {
      surface: 'bg-stone-100 text-ink border-stone-300',
      title: 'text-ink-500',
      value: 'text-ink',
      sub: 'text-ink-600',
      trend: 'text-petrol',
    },
  };

  const t = themes[activeVariant] || themes.stone;

  return (
    <div
      className={cn(
        'group relative p-5 rounded-[12px] border flex flex-col justify-between gap-4 overflow-hidden transition-[transform,border-color] duration-150 ease-studio hover:-translate-y-0.5 text-left shadow-xs',
        t.surface,
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className={cn('text-[11px] font-mono font-medium uppercase tracking-[0.12em] truncate', t.title)}>
          {title}
        </span>
        {Icon && <Icon className={cn('w-4 h-4 shrink-0 stroke-[1.9]', t.title)} aria-hidden="true" />}
      </div>

      <div className="flex items-baseline justify-between gap-2 pt-0.5">
        <span className={cn('text-4xl font-display font-bold tracking-tight tabular-nums leading-none', t.value)}>
          {displayValue}
        </span>

        {trend && (
          <span className={cn('inline-flex items-center gap-0.5 text-[11px] font-mono font-semibold uppercase shrink-0', t.trend)}>
            {isPositive ? (
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />
            ) : isNegative ? (
              <ArrowDownRight className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />
            ) : (
              <Minus className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />
            )}
            <span>{trend}</span>
          </span>
        )}
      </div>

      {activeLabel && (
        <div className={cn('text-xs font-medium pt-2.5 border-t border-current/15 truncate', t.sub)}>
          {activeLabel}
        </div>
      )}
    </div>
  );
};

export default StatWidget;
