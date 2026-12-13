import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import Card from '../common/Card.jsx';
import { cn } from '../../utils/cn.js';

export const StatWidget = ({
  title,
  value,
  trend,
  trendLabel,
  change,
  icon: Icon,
  variant,
  color,
}) => {
  const activeVariant = variant || color || 'signal';
  const activeLabel = trendLabel || change || '';

  let displayValue = value;
  if (typeof value === 'object' && value !== null) {
    displayValue = value.totalEvents ?? value.count ?? value.total ?? value.value ?? 0;
  } else if (displayValue === null || displayValue === undefined) {
    displayValue = 0;
  }

  const isPositive = trend === 'up' || (typeof trend === 'string' && trend.startsWith('+'));
  const isNegative = trend === 'down' || (typeof trend === 'string' && trend.startsWith('-'));

  const iconVariants = {
    signal: 'bg-signal-50 text-signal',
    terracotta: 'bg-signal-50 text-signal',
    forest: 'bg-forest-50 text-forest-600',
    sage: 'bg-forest-50 text-forest-600',
    ochre: 'bg-ochre-50 text-ochre-600',
    mustard: 'bg-ochre-50 text-ochre-600',
    cobalt: 'bg-cobalt-50 text-cobalt-600',
    lavender: 'bg-cobalt-50 text-cobalt-600',
    crimson: 'bg-crimson-50 text-crimson-600',
    ink: 'bg-paper-100 text-ink-700',
    charcoal: 'bg-paper-100 text-ink-700',
  };

  return (
    <Card padding="md" elevation="sm" className="flex flex-col justify-between space-y-3 hover:border-paper-300 transition-colors">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-ink-500 truncate">
          {title}
        </span>
        {Icon && (
          <div
            className={cn(
              'w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
              iconVariants[activeVariant] || iconVariants.signal
            )}
          >
            <Icon className="w-4 h-4 stroke-[2]" />
          </div>
        )}
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <span className="text-2xl sm:text-3xl font-heading font-bold text-ink tracking-tight tabular-nums leading-none">
          {displayValue}
        </span>

        {trend && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 text-[11px] font-medium px-2 py-0.5 rounded-full',
              isPositive
                ? 'bg-forest-50 text-forest-700'
                : isNegative
                ? 'bg-crimson-50 text-crimson-700'
                : 'bg-paper-100 text-ink-600'
            )}
          >
            {isPositive ? (
              <ArrowUpRight className="w-3 h-3 stroke-[2]" />
            ) : isNegative ? (
              <ArrowDownRight className="w-3 h-3 stroke-[2]" />
            ) : (
              <Minus className="w-3 h-3 stroke-[2]" />
            )}
            {trend}
          </span>
        )}
      </div>

      {activeLabel && (
        <div className="text-xs text-ink-500 truncate">
          {activeLabel}
        </div>
      )}
    </Card>
  );
};

export default StatWidget;
