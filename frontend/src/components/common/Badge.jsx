import React from 'react';
import { cn } from '../../utils/cn.js';

export const Badge = ({
  children,
  variant = 'ink',
  size = 'md',
  dot = false,
  className = '',
  title,
}) => {
  const baseStyles =
    'inline-flex items-center font-mono font-bold uppercase tracking-wider rounded-lg border-2 border-ink shadow-clay-xs select-none';

  const variants = {
    signal: 'bg-signal text-ink',
    terracotta: 'bg-signal text-ink',
    forest: 'bg-forest-100 text-forest-700',
    sage: 'bg-forest-100 text-forest-700',
    ochre: 'bg-ochre-400 text-ink',
    mustard: 'bg-ochre-400 text-ink',
    cobalt: 'bg-cobalt-100 text-cobalt-700',
    lavender: 'bg-cobalt-100 text-cobalt-700',
    peach: 'bg-peach-100 text-ink',
    crimson: 'bg-crimson-500 text-white',
    ink: 'bg-paper-100 text-ink',
    charcoal: 'bg-paper-100 text-ink',
    solid: 'bg-ink text-white',
  };

  const dotColors = {
    signal: 'bg-ink',
    terracotta: 'bg-ink',
    forest: 'bg-forest-500',
    sage: 'bg-forest-500',
    ochre: 'bg-ink',
    mustard: 'bg-ink',
    cobalt: 'bg-cobalt-500',
    lavender: 'bg-cobalt-500',
    peach: 'bg-signal',
    crimson: 'bg-white',
    ink: 'bg-signal',
    charcoal: 'bg-signal',
    solid: 'bg-ochre-400',
  };

  const sizes = {
    sm: 'text-[10px] px-2 py-0.5 gap-1.5',
    md: 'text-[11px] px-2.5 py-0.5 gap-1.5',
    lg: 'text-xs px-3 py-1 gap-2',
  };

  return (
    <span
      title={title}
      className={cn(
        baseStyles,
        variants[variant] || variants.ink,
        sizes[size] || sizes.md,
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            'w-2 h-2 rounded-sm border border-ink shrink-0',
            dotColors[variant] || dotColors.ink
          )}
        />
      )}
      <span>{children}</span>
    </span>
  );
};

export default Badge;
