import React from 'react';
import { Inbox } from 'lucide-react';
import Button from './Button.jsx';
import { cn } from '../../utils/cn.js';

export const EmptyState = ({
  icon: Icon = Inbox,
  title = 'No items found',
  description = 'There are no records to display at this moment.',
  actionLabel,
  onAction,
  actionIcon,
  className = '',
}) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center p-8 md:p-12 text-center bg-white border-2 border-ink rounded-3xl shadow-clay-md max-w-lg mx-auto space-y-4',
        className
      )}
    >
      <div className="w-16 h-16 bg-ochre-400 text-ink flex items-center justify-center border-2 border-ink rounded-2xl shadow-clay-sm -rotate-3">
        <Icon className="w-7 h-7 text-ink stroke-[2.25]" />
      </div>

      <div className="space-y-1.5 max-w-sm">
        <h4 className="font-display text-base uppercase tracking-tight text-ink">
          {title}
        </h4>
        <p className="text-xs font-medium text-ink-600 leading-relaxed">
          {description}
        </p>
      </div>

      {actionLabel && (
        <div className="pt-2">
          <Button
            variant="primary"
            size="sm"
            leftIcon={actionIcon}
            onClick={onAction}
          >
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
};

export default EmptyState;
