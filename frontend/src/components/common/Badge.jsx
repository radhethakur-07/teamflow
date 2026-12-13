import React from 'react';
import { cn } from '../../utils/cn.js';

/**
 * Architectural Editorial Stamp — Crisp geometric micro-label replacing bubbly candy pills.
 */
export const Badge = ({
  children,
  variant = 'ink',
  size = 'md',
  dot = false,
  className = '',
  title,
}) => {
  const baseStyles =
    'inline-flex items-center font-mono font-bold uppercase tracking-wider rounded-[2px] border select-none whitespace-nowrap leading-none';

  const variants = {
    forest: 'bg-forest-900 text-sakura-200 border-forest-900',
    sage: 'bg-forest-100 text-forest-900 border-forest-900/35',
    mint: 'bg-forest-100 text-forest-900 border-forest-900/35',
    moss: 'bg-forest-50 text-forest-700 border-forest-400',
    sakura: 'bg-sakura-200 text-forest-900 border-forest-900/50',
    blush: 'bg-sakura-100 text-sakura-800 border-sakura-400',
    signal: 'bg-sakura-200 text-forest-900 border-forest-900/50',
    terracotta: 'bg-peach-200 text-forest-900 border-forest-900/50',
    peach: 'bg-peach-200 text-forest-900 border-forest-900/45',
    ochre: 'bg-amber-100 text-amber-700 border-amber-500/45',
    mustard: 'bg-amber-100 text-amber-700 border-amber-500/45',
    cobalt: 'bg-forest-100 text-forest-900 border-forest-900/35',
    lavender: 'bg-sakura-100 text-sakura-800 border-sakura-400',
    crimson: 'bg-crimson-100 text-crimson-700 border-crimson-500/60',
    ink: 'bg-cream-200 text-charcoal-800 border-forest-900/25',
    charcoal: 'bg-cream-200 text-charcoal-800 border-forest-900/25',
    solid: 'bg-forest-950 text-cream border-forest-950',
  };

  const dotColors = {
    forest: 'bg-sakura-200',
    sage: 'bg-forest-700',
    mint: 'bg-forest-700',
    moss: 'bg-forest-500',
    sakura: 'bg-forest-900',
    blush: 'bg-sakura-700',
    signal: 'bg-forest-900',
    terracotta: 'bg-forest-900',
    peach: 'bg-forest-900',
    ochre: 'bg-amber-500',
    mustard: 'bg-amber-500',
    cobalt: 'bg-forest-700',
    lavender: 'bg-sakura-700',
    crimson: 'bg-crimson-600',
    ink: 'bg-charcoal-600',
    charcoal: 'bg-charcoal-600',
    solid: 'bg-sakura-200',
  };

  const sizes = {
    sm: 'text-[10.5px] px-2 py-1 gap-1.5',
    md: 'text-[11px] px-2.5 py-1 gap-1.5',
    lg: 'text-xs px-3 py-1.5 gap-2',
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
            'w-1.5 h-1.5 shrink-0',
            dotColors[variant] || dotColors.ink
          )}
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </span>
  );
};

export default Badge;
