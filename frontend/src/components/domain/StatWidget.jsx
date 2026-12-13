import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { cn } from '../../utils/cn.js';

/**
 * Multi-Shape Sculptural KPI Block — Each semantic role takes its own architectural form & material.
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
  const activeVariant = variant || color || 'forest';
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
      surface: 'mat-forest-lacquer text-cream border-[1.5px] border-forest-950 rounded-none',
      title: 'text-peach-100',
      value: 'text-sakura-200',
      sub: 'text-cream/80',
      trend: 'text-sakura-200',
    },
    sakura: {
      surface: 'mat-sakura-petal text-forest-900 border-[1.5px] border-forest-900 shape-leaf',
      title: 'text-forest-900',
      value: 'text-forest-900',
      sub: 'text-sakura-900',
      trend: 'text-forest-900',
    },
    signal: {
      surface: 'mat-sakura-petal text-forest-900 border-[1.5px] border-forest-900 shape-leaf',
      title: 'text-forest-900',
      value: 'text-forest-900',
      sub: 'text-sakura-900',
      trend: 'text-forest-900',
    },
    moss: {
      surface: 'mat-moss-stone text-forest-950 border-[1.5px] border-forest-950 shape-leaf-flip',
      title: 'text-forest-950',
      value: 'text-forest-950',
      sub: 'text-forest-950/80',
      trend: 'text-forest-950',
    },
    sage: {
      surface: 'mat-moss-stone text-forest-950 border-[1.5px] border-forest-950 shape-leaf-flip',
      title: 'text-forest-950',
      value: 'text-forest-950',
      sub: 'text-forest-950/80',
      trend: 'text-forest-950',
    },
    peach: {
      surface: 'mat-peach-plaster text-forest-900 border-[1.5px] border-forest-900 rounded-t-[42px] rounded-b-none',
      title: 'text-forest-900',
      value: 'text-forest-900',
      sub: 'text-peach-700',
      trend: 'text-sakura-800',
    },
    ochre: {
      surface: 'mat-peach-plaster text-forest-900 border-[1.5px] border-forest-900 rounded-t-[42px] rounded-b-none',
      title: 'text-forest-900',
      value: 'text-forest-900',
      sub: 'text-peach-700',
      trend: 'text-sakura-800',
    },
    cobalt: {
      surface: 'mat-deep-moss text-cream border-[1.5px] border-forest-950 rounded-none',
      title: 'text-sakura-200',
      value: 'text-cream',
      sub: 'text-peach-100/85',
      trend: 'text-sakura-200',
    },
    crimson: {
      surface: 'bg-crimson-100 text-crimson-700 border-2 border-crimson-700 rounded-none',
      title: 'text-crimson-700',
      value: 'text-crimson-700',
      sub: 'text-crimson-700/85',
      trend: 'text-crimson-700',
    },
  };

  const t = themes[activeVariant] || themes.forest;

  return (
    <div
      className={cn(
        'group relative p-5 sm:p-6 flex flex-col justify-between gap-4 overflow-hidden transition-transform duration-200 ease-botanical hover:-translate-y-1 text-left',
        t.surface,
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className={cn('text-xs font-mono font-bold uppercase tracking-wider truncate', t.title)}>
          {title}
        </span>
        {Icon && <Icon className={cn('w-4 h-4 shrink-0 stroke-[2]', t.title)} aria-hidden="true" />}
      </div>

      <div className="flex items-baseline justify-between gap-2 pt-1">
        <span className={cn('text-4xl sm:text-5xl font-display font-bold tracking-tight tabular-nums leading-none', t.value)}>
          {displayValue}
        </span>

        {trend && (
          <span className={cn('inline-flex items-center gap-0.5 text-xs font-mono font-bold uppercase shrink-0', t.trend)}>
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
        <div className={cn('text-xs font-semibold pt-2 border-t border-current/15 truncate', t.sub)}>
          {activeLabel}
        </div>
      )}
    </div>
  );
};

export default StatWidget;
