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
    'inline-flex items-center font-mono font-bold uppercase tracking-wider border-2 border-ink select-none';

  // Strict Brutalist palette mapping (supports both semantic tokens and legacy aliases without purple)
  const variants = {
    signal: 'bg-signal text-ink',
    terracotta: 'bg-signal text-ink',
    forest: 'bg-forest-50 text-forest-700',
    sage: 'bg-forest-50 text-forest-700',
    ochre: 'bg-ochre-400 text-ink',
    mustard: 'bg-ochre-400 text-ink',
    cobalt: 'bg-cobalt-500 text-white',
    lavender: 'bg-cobalt-500 text-white',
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
    cobalt: 'bg-white',
    lavender: 'bg-white',
    crimson: 'bg-white',
    ink: 'bg-signal',
    charcoal: 'bg-signal',
    solid: 'bg-signal',
  };

  const sizes = {
    sm: 'text-[10px] px-1.5 py-0.5 gap-1.5',
    md: 'text-[11px] px-2 py-0.5 gap-1.5',
    lg: 'text-xs px-2.5 py-1 gap-2',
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
            'w-2 h-2 border border-ink shrink-0',
            dotColors[variant] || dotColors.ink
          )}
        />
      )}
      <span>{children}</span>
    </span>
  );
};

export default Badge;
