import React from 'react';
import { cn } from '../../utils/cn.js';

export const Card = ({
  children,
  className = '',
  elevation = 'sm',
  padding = 'md',
  tone = 'cream',
  interactive = false,
  ...props
}) => {
  const tones = {
    cream: 'bg-cream-50 border-paper-200 text-charcoal',
    white: 'bg-cream-50 border-paper-200 text-charcoal',
    ivory: 'bg-cream-200/80 border-cream-300 text-charcoal',
    mint: 'bg-gradient-to-br from-forest-100 via-forest-50 to-cream-50 border-forest-300/70 text-forest-900',
    moss: 'bg-deep-moss-grad pattern-lattice-sage border-forest-500/60 text-cream',
    sage: 'bg-sage-moss-grad border-forest-400/70 text-forest-950',
    blush: 'bg-gradient-to-br from-sakura-100 via-sakura-50 to-peach-100 border-sakura-300/80 text-forest-900',
    sakura: 'bg-sakura-peach-grad border-forest-900/85 text-forest-900',
    peach: 'bg-peach-cream-grad border-peach-300/80 text-forest-900',
    forest: 'bg-forest-emerald-grad pattern-seigaiha-dark border-forest-700/70 text-cream',
    midnight: 'bg-forest-950 pattern-seigaiha-dark border-forest-800 text-cream',
    postal: 'bg-cream-50 border-2 border-forest-900 text-charcoal',
  };

  const elevations = {
    none: 'border rounded-2xl',
    sm: 'border rounded-2xl shadow-xs',
    md: 'border rounded-2xl shadow-soft',
    lg: 'border rounded-3xl shadow-elevated',
    postal: 'border-2 rounded-2xl shadow-postal-sm',
  };

  const paddings = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-5',
    lg: 'p-6',
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden transition-[transform,box-shadow,border-color] duration-200 ease-botanical',
        interactive && 'hover:-translate-y-0.5 hover:shadow-elevated',
        tones[tone] || tones.cream,
        elevations[elevation] || elevations.sm,
        paddings[padding] || paddings.md,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
