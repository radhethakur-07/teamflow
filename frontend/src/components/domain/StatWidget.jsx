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
    signal: { icon: 'bg-signal text-ink', shell: 'bg-peach-100' },
    terracotta: { icon: 'bg-signal text-ink', shell: 'bg-peach-100' },
    forest: { icon: 'bg-forest-500 text-white', shell: 'bg-forest-100' },
    sage: { icon: 'bg-forest-500 text-white', shell: 'bg-forest-100' },
    ochre: { icon: 'bg-ochre-400 text-ink', shell: 'bg-ochre-100' },
    mustard: { icon: 'bg-ochre-400 text-ink', shell: 'bg-ochre-100' },
    cobalt: { icon: 'bg-cobalt-500 text-white', shell: 'bg-cobalt-100' },
    lavender: { icon: 'bg-cobalt-500 text-white', shell: 'bg-cobalt-100' },
    crimson: { icon: 'bg-crimson-500 text-white', shell: 'bg-crimson-50' },
    ink: { icon: 'bg-ink text-white', shell: 'bg-paper-100' },
    charcoal: { icon: 'bg-ink text-white', shell: 'bg-paper-100' },
  };

  const palette = iconVariants[activeVariant] || iconVariants.signal;

  return (
    <Card
      padding="none"
      elevation="sm"
      className={cn('flex flex-col justify-between overflow-hidden p-4 space-y-3', palette.shell)}
    >
      {/* Top Label Strip */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-ink truncate">
          {title}
        </span>
        {Icon && (
          <div
            className={cn(
              'w-9 h-9 border-2 border-ink rounded-xl shadow-clay-xs -rotate-3 flex items-center justify-center shrink-0',
              palette.icon
            )}
          >
            <Icon className="w-4 h-4 stroke-[2.5]" />
          </div>
        )}
      </div>

      {/* Center Value Window */}
      <div className="px-3.5 py-3 flex items-baseline justify-between gap-2 bg-white border-2 border-ink rounded-2xl shadow-clay-xs">
        <span className="text-3xl font-display text-ink tracking-tight tabular-nums leading-none">
          {displayValue}
        </span>

        {trend && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-lg border border-ink',
              isPositive
                ? 'bg-forest-100 text-forest-700'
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
        <div className="text-[11px] font-mono font-bold text-ink-600 truncate px-0.5">
          {activeLabel}
        </div>
      )}
    </Card>
  );
};

export default StatWidget;
