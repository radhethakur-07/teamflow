import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { SakuraCrest } from '../common/BotanicalMotifs.jsx';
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
      surface: 'bg-forest-emerald-grad pattern-seigaiha-dark border-forest-800 text-cream shadow-elevated',
      title: 'text-cream/85',
      value: 'text-sakura-200',
      sub: 'text-peach-100/90',
      iconBox: 'bg-forest-950/60 border border-sakura-200/35 text-sakura-200',
      trendUp: 'bg-sakura-200 text-forest-900 border-sakura-200',
      trendNeutral: 'bg-forest-800/80 text-cream border-forest-600',
      trendDown: 'bg-crimson-100 text-crimson-700 border-crimson-200',
      crestPetal: '#F2B8C6',
      crestStroke: '#FAF3E7',
    },
    sakura: {
      surface: 'bg-sakura-peach-grad border-2 border-forest-900 text-forest-900 shadow-postal-sm',
      title: 'text-forest-900',
      value: 'text-forest-900',
      sub: 'text-sakura-900/85',
      iconBox: 'bg-forest-900 text-sakura-200 border border-forest-900',
      trendUp: 'bg-forest-900 text-cream border-forest-900',
      trendNeutral: 'bg-cream/90 text-forest-900 border-forest-900/20',
      trendDown: 'bg-crimson-600 text-cream border-crimson-700',
      crestPetal: '#FAF3E7',
      crestStroke: '#163D32',
    },
    signal: {
      surface: 'bg-sakura-peach-grad border-2 border-forest-900 text-forest-900 shadow-postal-sm',
      title: 'text-forest-900',
      value: 'text-forest-900',
      sub: 'text-sakura-900/85',
      iconBox: 'bg-forest-900 text-sakura-200 border border-forest-900',
      trendUp: 'bg-forest-900 text-cream border-forest-900',
      trendNeutral: 'bg-cream/90 text-forest-900 border-forest-900/20',
      trendDown: 'bg-crimson-600 text-cream border-crimson-700',
      crestPetal: '#FAF3E7',
      crestStroke: '#163D32',
    },
    moss: {
      surface: 'bg-deep-moss-grad pattern-lattice-sage border-forest-700/60 text-cream shadow-soft',
      title: 'text-cream/90',
      value: 'text-cream',
      sub: 'text-sakura-100/90',
      iconBox: 'bg-forest-950/50 border border-cream/30 text-peach-200',
      trendUp: 'bg-cream text-forest-900 border-cream',
      trendNeutral: 'bg-forest-900/50 text-cream border-cream/25',
      trendDown: 'bg-crimson-100 text-crimson-700 border-crimson-200',
      crestPetal: '#EFC3A4',
      crestStroke: '#FAF3E7',
    },
    sage: {
      surface: 'bg-sage-moss-grad border-2 border-forest-900/85 text-forest-950 shadow-soft',
      title: 'text-forest-900',
      value: 'text-forest-950',
      sub: 'text-forest-900/80',
      iconBox: 'bg-forest-900 text-cream border border-forest-900',
      trendUp: 'bg-forest-900 text-cream border-forest-900',
      trendNeutral: 'bg-cream/85 text-forest-900 border-forest-900/20',
      trendDown: 'bg-crimson-600 text-cream border-crimson-700',
      crestPetal: '#FAF3E7',
      crestStroke: '#163D32',
    },
    peach: {
      surface: 'bg-peach-cream-grad border border-peach-300 text-forest-900 shadow-soft',
      title: 'text-forest-900/85',
      value: 'text-forest-900',
      sub: 'text-peach-700',
      iconBox: 'bg-sakura-200 text-forest-900 border border-sakura-400/70',
      trendUp: 'bg-forest-900 text-cream border-forest-900',
      trendNeutral: 'bg-cream text-forest-900 border-peach-300',
      trendDown: 'bg-crimson-600 text-cream border-crimson-700',
      crestPetal: '#F2B8C6',
      crestStroke: '#163D32',
    },
    ochre: {
      surface: 'bg-peach-cream-grad border border-peach-300 text-forest-900 shadow-soft',
      title: 'text-forest-900/85',
      value: 'text-forest-900',
      sub: 'text-peach-700',
      iconBox: 'bg-sakura-200 text-forest-900 border border-sakura-400/70',
      trendUp: 'bg-forest-900 text-cream border-forest-900',
      trendNeutral: 'bg-cream text-forest-900 border-peach-300',
      trendDown: 'bg-crimson-600 text-cream border-crimson-700',
      crestPetal: '#F2B8C6',
      crestStroke: '#163D32',
    },
    cobalt: {
      surface: 'bg-sage-moss-grad border-2 border-forest-900/85 text-forest-950 shadow-soft',
      title: 'text-forest-900',
      value: 'text-forest-950',
      sub: 'text-forest-900/80',
      iconBox: 'bg-forest-900 text-cream border border-forest-900',
      trendUp: 'bg-forest-900 text-cream border-forest-900',
      trendNeutral: 'bg-cream/85 text-forest-900 border-forest-900/20',
      trendDown: 'bg-crimson-600 text-cream border-crimson-700',
      crestPetal: '#FAF3E7',
      crestStroke: '#163D32',
    },
    crimson: {
      surface: 'bg-gradient-to-br from-crimson-100 via-sakura-100 to-peach-100 border-2 border-crimson-500/70 text-crimson-700 shadow-soft',
      title: 'text-crimson-700',
      value: 'text-crimson-700',
      sub: 'text-crimson-700/85',
      iconBox: 'bg-crimson-600 text-cream border border-crimson-700',
      trendUp: 'bg-forest-900 text-cream border-forest-900',
      trendNeutral: 'bg-cream text-crimson-700 border-crimson-200',
      trendDown: 'bg-crimson-700 text-cream border-crimson-700',
      crestPetal: '#FADADD',
      crestStroke: '#7C1F20',
    },
  };

  const t = themes[activeVariant] || themes.forest;

  return (
    <div
      className={cn(
        'group relative rounded-3xl border p-5 flex flex-col justify-between gap-4 overflow-hidden transition-[transform,box-shadow] duration-200 ease-botanical hover:-translate-y-1 hover:shadow-elevated text-left',
        t.surface,
        className
      )}
    >
      {/* Subtle Expressive Sakura/Botanical Watermark in bottom right */}
      <SakuraCrest
        size={68}
        petalColor={t.crestPetal}
        strokeColor={t.crestStroke}
        coreColor="#EFC3A4"
        className="absolute -bottom-3 -right-3 opacity-15 pointer-events-none transition-transform duration-300 ease-botanical group-hover:scale-110"
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className={cn('text-xs font-sans font-bold tracking-wide truncate', t.title)}>
          {title}
        </span>
        {Icon && (
          <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center shrink-0', t.iconBox)}>
            <Icon className="w-4 h-4 stroke-[2]" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="relative z-10 flex items-end justify-between gap-2 pt-1">
        <span className={cn('text-4xl font-display font-bold tracking-tight tabular-nums leading-none', t.value)}>
          {displayValue}
        </span>

        {trend && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border shrink-0',
              isPositive ? t.trendUp : isNegative ? t.trendDown : t.trendNeutral
            )}
          >
            {isPositive ? (
              <ArrowUpRight className="w-3 h-3 stroke-[2.2]" aria-hidden="true" />
            ) : isNegative ? (
              <ArrowDownRight className="w-3 h-3 stroke-[2.2]" aria-hidden="true" />
            ) : (
              <Minus className="w-3 h-3 stroke-[2.2]" aria-hidden="true" />
            )}
            <span>{trend}</span>
          </span>
        )}
      </div>

      {activeLabel && (
        <div className={cn('relative z-10 text-xs font-medium truncate', t.sub)}>
          {activeLabel}
        </div>
      )}
    </div>
  );
};

export default StatWidget;
