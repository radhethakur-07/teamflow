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
    none: 'border-2 border-ink bg-white',
    sm: 'border-2 border-ink bg-white shadow-brutal-sm',
    md: 'border-2 border-ink bg-white shadow-brutal-md',
    lg: 'border-2 border-ink bg-white shadow-brutal-lg',
  };

  const paddings = {
    none: 'p-0',
    sm: 'p-3.5',
    md: 'p-5',
    lg: 'p-7',
  };

  return (
    <div
      className={cn(
        'transition-transform duration-150',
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
