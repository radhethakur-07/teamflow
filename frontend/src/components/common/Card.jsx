import React from 'react';
import { cn } from '../../utils/cn.js';

export const Card = ({
  children,
  className = '',
  elevation = 'sm',
  padding = 'md',
  ...props
}) => {
  const elevations = {
    none: 'border-2 border-ink bg-white rounded-2xl',
    sm: 'border-2 border-ink bg-white rounded-2xl shadow-clay-sm',
    md: 'border-2 border-ink bg-white rounded-2xl shadow-clay-md',
    lg: 'border-2 border-ink bg-white rounded-3xl shadow-clay-lg',
  };

  const paddings = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-5',
    lg: 'p-7',
  };

  return (
    <div
      className={cn(
        'transition-transform duration-150 overflow-hidden',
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
