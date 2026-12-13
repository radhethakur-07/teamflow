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
    signal: 'bg-signal text-ink',
    terracotta: 'bg-signal text-ink',
    forest: 'bg-forest-500 text-white',
    sage: 'bg-forest-500 text-white',
    ochre: 'bg-ochre-400 text-ink',
    mustard: 'bg-ochre-400 text-ink',
    cobalt: 'bg-cobalt-500 text-white',
    lavender: 'bg-cobalt-500 text-white',
    crimson: 'bg-crimson-500 text-white',
    ink: 'bg-ink text-white',
    charcoal: 'bg-ink text-white',
  };

  return (
    <Card padding="none" elevation="sm" className="flex flex-col justify-between overflow-hidden">
      {/* Top Label Strip */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b-2 border-ink bg-paper-100">
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-ink truncate">
          {title}
        </span>
        {Icon && (
          <div
            className={cn(
              'w-7 h-7 border-2 border-ink flex items-center justify-center shrink-0',
              iconVariants[activeVariant] || iconVariants.signal
            )}
          >
            <Icon className="w-3.5 h-3.5 stroke-[2.5]" />
          </div>
        )}
      </div>

      {/* Center Value Display */}
      <div className="px-4 py-4 flex items-baseline justify-between gap-2 bg-white">
        <span className="text-3xl font-display text-ink tracking-tight tabular-nums leading-none">
          {displayValue}
        </span>

        {trend && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 border border-ink',
              isPositive
                ? 'bg-forest-50 text-forest-700'
                : isNegative
                ? 'bg-crimson-50 text-crimson-700'
                : 'bg-paper-100 text-ink'
            )}
          >
            {isPositive ? (
              <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
            ) : isNegative ? (
              <ArrowDownRight className="w-3 h-3 stroke-[2.5]" />
            ) : (
              <Minus className="w-3 h-3 stroke-[2.5]" />
            )}
            {trend}
          </span>
        )}
      </div>

      {/* Bottom Footnote */}
      {activeLabel && (
        <div className="px-4 py-2 border-t-2 border-ink bg-paper-50 text-[11px] font-mono font-medium text-ink-600 truncate">
          {activeLabel}
        </div>
      )}
    </Card>
  );
};

export default StatWidget;
