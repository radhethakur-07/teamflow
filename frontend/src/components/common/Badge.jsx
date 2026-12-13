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
    'inline-flex items-center font-heading font-semibold rounded-md border select-none whitespace-nowrap';

  const variants = {
    signal: 'bg-signal-50 text-signal-700 border-signal-200',
    terracotta: 'bg-signal-50 text-signal-700 border-signal-200',
    forest: 'bg-forest-50 text-forest-700 border-forest-200',
    sage: 'bg-forest-50 text-forest-700 border-forest-200',
    ochre: 'bg-ochre-50 text-ochre-700 border-ochre-200',
    mustard: 'bg-ochre-50 text-ochre-700 border-ochre-200',
    cobalt: 'bg-cobalt-50 text-cobalt-700 border-cobalt-200',
    lavender: 'bg-cobalt-50 text-cobalt-700 border-cobalt-200',
    peach: 'bg-peach-50 text-signal-700 border-peach-200',
    crimson: 'bg-crimson-50 text-crimson-700 border-crimson-200',
    ink: 'bg-paper-100 text-ink-700 border-paper-200',
    charcoal: 'bg-paper-100 text-ink-700 border-paper-200',
    solid: 'bg-ink text-white border-ink',
  };

  const dotColors = {
    signal: 'bg-signal-500',
    terracotta: 'bg-signal-500',
    forest: 'bg-forest-500',
    sage: 'bg-forest-500',
    ochre: 'bg-ochre-500',
    mustard: 'bg-ochre-500',
    cobalt: 'bg-cobalt-500',
    lavender: 'bg-cobalt-500',
    peach: 'bg-signal-500',
    crimson: 'bg-crimson-500',
    ink: 'bg-ink-500',
    charcoal: 'bg-ink-500',
    solid: 'bg-ochre-400',
  };

  const sizes = {
    sm: 'text-[11px] px-2 py-0.5 gap-1.5',
    md: 'text-xs px-2.5 py-0.5 gap-1.5',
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
            'w-1.5 h-1.5 rounded-full shrink-0',
            dotColors[variant] || dotColors.ink
          )}
        />
      )}
      <span>{children}</span>
    </span>
  );
};

export default Badge;
