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
    none: 'border border-paper-200 bg-white rounded-xl',
    sm: 'border border-paper-200 bg-white rounded-xl shadow-xs',
    md: 'border border-paper-200 bg-white rounded-xl shadow-soft',
    lg: 'border border-paper-200 bg-white rounded-2xl shadow-elevated',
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
        'transition-shadow duration-150 overflow-hidden',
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
